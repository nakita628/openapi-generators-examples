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

export function get_3Key() {
  return ['3'] as const
}

export function get3AuthenticationQueryKey() {
  return ['3', '/3/authentication'] as const
}

export function get3AuthenticationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['authentication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['authentication']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['authentication']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['authentication']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3AuthenticationQueryKey>
  >({
    queryKey: get3AuthenticationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].authentication.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3Authentication<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['authentication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['authentication']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['authentication']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3AuthenticationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['authentication']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3AuthenticationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3Authentication<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['authentication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['authentication']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['authentication']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3AuthenticationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['authentication']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3AuthenticationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3AccountAccountIdQueryKey(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}', params, keyArgs] as const
}

export function get3AccountAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3AccountAccountIdQueryKey>
  >({
    queryKey: get3AccountAccountIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .account(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3AccountAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3AccountAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3AccountAccountIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3AccountAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3AccountAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3AccountAccountIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost3AccountAccountIdFavoriteMutationKey() {
  return ['3', '/3/account/{account_id}/favorite', 'POST'] as const
}

export function getPost3AccountAccountIdFavoriteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['3']['account']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['3']['account']>['favorite']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['3']['account']>['favorite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost3AccountAccountIdFavoriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['3'].account(params).favorite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost3AccountAccountIdFavorite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['3']['account']>['favorite']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['3']['account']>['favorite']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost3AccountAccountIdFavoriteMutationOptions<TError, TOnMutateResult>(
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

export function getPost3AccountAccountIdWatchlistMutationKey() {
  return ['3', '/3/account/{account_id}/watchlist', 'POST'] as const
}

export function getPost3AccountAccountIdWatchlistMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['3']['account']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['3']['account']>['watchlist']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['3']['account']>['watchlist']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost3AccountAccountIdWatchlistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['3'].account(params).watchlist.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost3AccountAccountIdWatchlist<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['3']['account']>['watchlist']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['3']['account']>['watchlist']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost3AccountAccountIdWatchlistMutationOptions<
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

export function get3AccountAccountIdFavoriteMoviesQueryKey(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}/favorite/movies', params, keyArgs] as const
}

export function get3AccountAccountIdFavoriteMoviesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3AccountAccountIdFavoriteMoviesQueryKey>
  >({
    queryKey: get3AccountAccountIdFavoriteMoviesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .account(params)
        .favorite.movies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3AccountAccountIdFavoriteMovies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3AccountAccountIdFavoriteMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3AccountAccountIdFavoriteMoviesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3AccountAccountIdFavoriteMovies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3AccountAccountIdFavoriteMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3AccountAccountIdFavoriteMoviesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3AccountAccountIdFavoriteTvQueryKey(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}/favorite/tv', params, keyArgs] as const
}

export function get3AccountAccountIdFavoriteTvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3AccountAccountIdFavoriteTvQueryKey>
  >({
    queryKey: get3AccountAccountIdFavoriteTvQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .account(params)
        .favorite.tv.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3AccountAccountIdFavoriteTv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3AccountAccountIdFavoriteTvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3AccountAccountIdFavoriteTvQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3AccountAccountIdFavoriteTv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3AccountAccountIdFavoriteTvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3AccountAccountIdFavoriteTvQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3AccountAccountIdListsQueryKey(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}/lists', params, keyArgs] as const
}

export function get3AccountAccountIdListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['lists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['lists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3AccountAccountIdListsQueryKey>
  >({
    queryKey: get3AccountAccountIdListsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .account(params)
        .lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3AccountAccountIdLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3AccountAccountIdListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3AccountAccountIdListsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3AccountAccountIdLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3AccountAccountIdListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3AccountAccountIdListsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3AccountAccountIdRatedMoviesQueryKey(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}/rated/movies', params, keyArgs] as const
}

export function get3AccountAccountIdRatedMoviesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3AccountAccountIdRatedMoviesQueryKey>
  >({
    queryKey: get3AccountAccountIdRatedMoviesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .account(params)
        .rated.movies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3AccountAccountIdRatedMovies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3AccountAccountIdRatedMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3AccountAccountIdRatedMoviesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3AccountAccountIdRatedMovies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3AccountAccountIdRatedMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3AccountAccountIdRatedMoviesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3AccountAccountIdRatedTvQueryKey(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}/rated/tv', params, keyArgs] as const
}

export function get3AccountAccountIdRatedTvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3AccountAccountIdRatedTvQueryKey>
  >({
    queryKey: get3AccountAccountIdRatedTvQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .account(params)
        .rated.tv.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3AccountAccountIdRatedTv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3AccountAccountIdRatedTvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3AccountAccountIdRatedTvQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3AccountAccountIdRatedTv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3AccountAccountIdRatedTvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3AccountAccountIdRatedTvQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3AccountAccountIdRatedTvEpisodesQueryKey(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}/rated/tv/episodes', params, keyArgs] as const
}

export function get3AccountAccountIdRatedTvEpisodesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3AccountAccountIdRatedTvEpisodesQueryKey>
  >({
    queryKey: get3AccountAccountIdRatedTvEpisodesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .account(params)
        .rated.tv.episodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3AccountAccountIdRatedTvEpisodes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3AccountAccountIdRatedTvEpisodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3AccountAccountIdRatedTvEpisodesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3AccountAccountIdRatedTvEpisodes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3AccountAccountIdRatedTvEpisodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3AccountAccountIdRatedTvEpisodesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3AccountAccountIdWatchlistMoviesQueryKey(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}/watchlist/movies', params, keyArgs] as const
}

export function get3AccountAccountIdWatchlistMoviesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3AccountAccountIdWatchlistMoviesQueryKey>
  >({
    queryKey: get3AccountAccountIdWatchlistMoviesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .account(params)
        .watchlist.movies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3AccountAccountIdWatchlistMovies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3AccountAccountIdWatchlistMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3AccountAccountIdWatchlistMoviesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3AccountAccountIdWatchlistMovies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3AccountAccountIdWatchlistMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3AccountAccountIdWatchlistMoviesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3AccountAccountIdWatchlistTvQueryKey(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}/watchlist/tv', params, keyArgs] as const
}

export function get3AccountAccountIdWatchlistTvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3AccountAccountIdWatchlistTvQueryKey>
  >({
    queryKey: get3AccountAccountIdWatchlistTvQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .account(params)
        .watchlist.tv.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3AccountAccountIdWatchlistTv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3AccountAccountIdWatchlistTvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3AccountAccountIdWatchlistTvQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3AccountAccountIdWatchlistTv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3AccountAccountIdWatchlistTvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3AccountAccountIdWatchlistTvQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3AuthenticationGuestSessionNewQueryKey() {
  return ['3', '/3/authentication/guest_session/new'] as const
}

export function get3AuthenticationGuestSessionNewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['authentication']['guest_session']['new']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['3']['authentication']['guest_session']['new']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['authentication']['guest_session']['new']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['authentication']['guest_session']['new']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3AuthenticationGuestSessionNewQueryKey>
  >({
    queryKey: get3AuthenticationGuestSessionNewQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].authentication.guest_session.new.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3AuthenticationGuestSessionNew<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['authentication']['guest_session']['new']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['3']['authentication']['guest_session']['new']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['3']['authentication']['guest_session']['new']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3AuthenticationGuestSessionNewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['authentication']['guest_session']['new']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3AuthenticationGuestSessionNewQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3AuthenticationGuestSessionNew<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['authentication']['guest_session']['new']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['3']['authentication']['guest_session']['new']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['3']['authentication']['guest_session']['new']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3AuthenticationGuestSessionNewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['authentication']['guest_session']['new']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3AuthenticationGuestSessionNewQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3AuthenticationTokenNewQueryKey() {
  return ['3', '/3/authentication/token/new'] as const
}

export function get3AuthenticationTokenNewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['authentication']['token']['new']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['authentication']['token']['new']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['authentication']['token']['new']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['authentication']['token']['new']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3AuthenticationTokenNewQueryKey>
  >({
    queryKey: get3AuthenticationTokenNewQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].authentication.token.new.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3AuthenticationTokenNew<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['authentication']['token']['new']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['authentication']['token']['new']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['authentication']['token']['new']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3AuthenticationTokenNewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['authentication']['token']['new']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3AuthenticationTokenNewQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3AuthenticationTokenNew<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['authentication']['token']['new']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['authentication']['token']['new']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['authentication']['token']['new']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3AuthenticationTokenNewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['authentication']['token']['new']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3AuthenticationTokenNewQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost3AuthenticationSessionNewMutationKey() {
  return ['3', '/3/authentication/session/new', 'POST'] as const
}

export function getPost3AuthenticationSessionNewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['authentication']['session']['new']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['authentication']['session']['new']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['3']['authentication']['session']['new']['post']>[0]
      options?: Parameters<(typeof client)['3']['authentication']['session']['new']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost3AuthenticationSessionNewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['3'].authentication.session.new.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost3AuthenticationSessionNew<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['authentication']['session']['new']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['authentication']['session']['new']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['3']['authentication']['session']['new']['post']>[0]
          options?: Parameters<(typeof client)['3']['authentication']['session']['new']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost3AuthenticationSessionNewMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost3AuthenticationSessionConvert4MutationKey() {
  return ['3', '/3/authentication/session/convert/4', 'POST'] as const
}

export function getPost3AuthenticationSessionConvert4MutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['3']['authentication']['session']['convert']['4']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['3']['authentication']['session']['convert']['4']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['3']['authentication']['session']['convert']['4']['post']>[0]
      options?: Parameters<
        (typeof client)['3']['authentication']['session']['convert']['4']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost3AuthenticationSessionConvert4MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['3'].authentication.session.convert['4'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost3AuthenticationSessionConvert4<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['3']['authentication']['session']['convert']['4']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['3']['authentication']['session']['convert']['4']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['3']['authentication']['session']['convert']['4']['post']
          >[0]
          options?: Parameters<
            (typeof client)['3']['authentication']['session']['convert']['4']['post']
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
  const mutationDefaults = getPost3AuthenticationSessionConvert4MutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost3AuthenticationTokenValidateWithLoginMutationKey() {
  return ['3', '/3/authentication/token/validate_with_login', 'POST'] as const
}

export function getPost3AuthenticationTokenValidateWithLoginMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['3']['authentication']['token']['validate_with_login']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['3']['authentication']['token']['validate_with_login']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['3']['authentication']['token']['validate_with_login']['post']
      >[0]
      options?: Parameters<
        (typeof client)['3']['authentication']['token']['validate_with_login']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost3AuthenticationTokenValidateWithLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['3'].authentication.token.validate_with_login.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost3AuthenticationTokenValidateWithLogin<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['3']['authentication']['token']['validate_with_login']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['3']['authentication']['token']['validate_with_login']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['3']['authentication']['token']['validate_with_login']['post']
          >[0]
          options?: Parameters<
            (typeof client)['3']['authentication']['token']['validate_with_login']['post']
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
  const mutationDefaults = getPost3AuthenticationTokenValidateWithLoginMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete3AuthenticationSessionMutationKey() {
  return ['3', '/3/authentication/session', 'DELETE'] as const
}

export function getDelete3AuthenticationSessionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['authentication']['session']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['authentication']['session']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['3']['authentication']['session']['delete']>[0]
      options?: Parameters<(typeof client)['3']['authentication']['session']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete3AuthenticationSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['3'].authentication.session.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete3AuthenticationSession<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['authentication']['session']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['authentication']['session']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['3']['authentication']['session']['delete']>[0]
          options?: Parameters<(typeof client)['3']['authentication']['session']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete3AuthenticationSessionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get3CertificationMovieListQueryKey() {
  return ['3', '/3/certification/movie/list'] as const
}

export function get3CertificationMovieListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['certification']['movie']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['certification']['movie']['list']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['certification']['movie']['list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['certification']['movie']['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3CertificationMovieListQueryKey>
  >({
    queryKey: get3CertificationMovieListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].certification.movie.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3CertificationMovieList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['certification']['movie']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['certification']['movie']['list']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['certification']['movie']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3CertificationMovieListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['certification']['movie']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3CertificationMovieListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3CertificationMovieList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['certification']['movie']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['certification']['movie']['list']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['certification']['movie']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3CertificationMovieListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['certification']['movie']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3CertificationMovieListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3CertificationTvListQueryKey() {
  return ['3', '/3/certification/tv/list'] as const
}

export function get3CertificationTvListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['certification']['tv']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['certification']['tv']['list']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['certification']['tv']['list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['certification']['tv']['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3CertificationTvListQueryKey>
  >({
    queryKey: get3CertificationTvListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].certification.tv.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3CertificationTvList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['certification']['tv']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['certification']['tv']['list']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['certification']['tv']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3CertificationTvListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['certification']['tv']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3CertificationTvListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3CertificationTvList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['certification']['tv']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['certification']['tv']['list']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['certification']['tv']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3CertificationTvListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['certification']['tv']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3CertificationTvListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3MovieChangesQueryKey(
  options?: Parameters<(typeof client)['3']['movie']['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/changes', keyArgs] as const
}

export function get3MovieChangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['movie']['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['changes']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['movie']['changes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['movie']['changes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3MovieChangesQueryKey>
  >({
    queryKey: get3MovieChangesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].movie.changes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3MovieChanges<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['movie']['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['changes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['movie']['changes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['movie']['changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3MovieChangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3MovieChanges<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['movie']['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['changes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['movie']['changes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['movie']['changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3MovieChangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3PersonChangesQueryKey(
  options?: Parameters<(typeof client)['3']['person']['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/person/changes', keyArgs] as const
}

export function get3PersonChangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['person']['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['person']['changes']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['person']['changes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['person']['changes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3PersonChangesQueryKey>
  >({
    queryKey: get3PersonChangesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].person.changes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3PersonChanges<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['person']['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['person']['changes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['person']['changes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3PersonChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['person']['changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3PersonChangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3PersonChanges<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['person']['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['person']['changes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['person']['changes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3PersonChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['person']['changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3PersonChangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3TvChangesQueryKey(
  options?: Parameters<(typeof client)['3']['tv']['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/changes', keyArgs] as const
}

export function get3TvChangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['tv']['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['changes']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['tv']['changes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['tv']['changes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvChangesQueryKey>
  >({
    queryKey: get3TvChangesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].tv.changes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3TvChanges<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['tv']['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['changes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['tv']['changes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['tv']['changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3TvChangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3TvChanges<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['tv']['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['changes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['tv']['changes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['tv']['changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3TvChangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3CollectionCollectionIdQueryKey(
  params: Parameters<(typeof client)['3']['collection']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['collection']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/collection/{collection_id}', params, keyArgs] as const
}

export function get3CollectionCollectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['collection']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['collection']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3CollectionCollectionIdQueryKey>
  >({
    queryKey: get3CollectionCollectionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .collection(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3CollectionCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['collection']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3CollectionCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['collection']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3CollectionCollectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3CollectionCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['collection']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3CollectionCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['collection']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3CollectionCollectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3CollectionCollectionIdImagesQueryKey(
  params: Parameters<(typeof client)['3']['collection']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['collection']>['images']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/collection/{collection_id}/images', params, keyArgs] as const
}

export function get3CollectionCollectionIdImagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['collection']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['collection']>['images']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['images']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3CollectionCollectionIdImagesQueryKey>
  >({
    queryKey: get3CollectionCollectionIdImagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .collection(params)
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3CollectionCollectionIdImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['collection']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['images']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3CollectionCollectionIdImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['collection']>['images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3CollectionCollectionIdImagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3CollectionCollectionIdImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['collection']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['images']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3CollectionCollectionIdImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['collection']>['images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3CollectionCollectionIdImagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3CollectionCollectionIdTranslationsQueryKey(
  params: Parameters<(typeof client)['3']['collection']>[0],
) {
  return ['3', '/3/collection/{collection_id}/translations', params] as const
}

export function get3CollectionCollectionIdTranslationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['translations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['collection']>['translations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['collection']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['collection']>['translations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['translations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3CollectionCollectionIdTranslationsQueryKey>
  >({
    queryKey: get3CollectionCollectionIdTranslationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .collection(params)
        .translations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3CollectionCollectionIdTranslations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['translations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['collection']>['translations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['collection']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['collection']>['translations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3CollectionCollectionIdTranslationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['collection']>['translations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3CollectionCollectionIdTranslationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3CollectionCollectionIdTranslations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['translations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['collection']>['translations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['collection']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['collection']>['translations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3CollectionCollectionIdTranslationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['collection']>['translations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3CollectionCollectionIdTranslationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3CompanyCompanyIdQueryKey(
  params: Parameters<(typeof client)['3']['company']>[0],
) {
  return ['3', '/3/company/{company_id}', params] as const
}

export function get3CompanyCompanyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['company']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['company']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3CompanyCompanyIdQueryKey>
  >({
    queryKey: get3CompanyCompanyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .company(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3CompanyCompanyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['company']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3CompanyCompanyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['company']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3CompanyCompanyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3CompanyCompanyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['company']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3CompanyCompanyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['company']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3CompanyCompanyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3CompanyCompanyIdAlternativeNamesQueryKey(
  params: Parameters<(typeof client)['3']['company']>[0],
) {
  return ['3', '/3/company/{company_id}/alternative_names', params] as const
}

export function get3CompanyCompanyIdAlternativeNamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['alternative_names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['company']>['alternative_names']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['company']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['company']>['alternative_names']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['alternative_names']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3CompanyCompanyIdAlternativeNamesQueryKey>
  >({
    queryKey: get3CompanyCompanyIdAlternativeNamesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .company(params)
        .alternative_names.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3CompanyCompanyIdAlternativeNames<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['alternative_names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['company']>['alternative_names']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['company']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['company']>['alternative_names']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3CompanyCompanyIdAlternativeNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['company']>['alternative_names']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3CompanyCompanyIdAlternativeNamesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3CompanyCompanyIdAlternativeNames<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['alternative_names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['company']>['alternative_names']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['company']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['company']>['alternative_names']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3CompanyCompanyIdAlternativeNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['company']>['alternative_names']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3CompanyCompanyIdAlternativeNamesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3CompanyCompanyIdImagesQueryKey(
  params: Parameters<(typeof client)['3']['company']>[0],
) {
  return ['3', '/3/company/{company_id}/images', params] as const
}

export function get3CompanyCompanyIdImagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['company']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['company']>['images']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['images']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3CompanyCompanyIdImagesQueryKey>
  >({
    queryKey: get3CompanyCompanyIdImagesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .company(params)
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3CompanyCompanyIdImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['company']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['images']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3CompanyCompanyIdImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['company']>['images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3CompanyCompanyIdImagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3CompanyCompanyIdImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['company']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['images']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3CompanyCompanyIdImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['company']>['images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3CompanyCompanyIdImagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3ConfigurationQueryKey() {
  return ['3', '/3/configuration'] as const
}

export function get3ConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['configuration']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['configuration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3ConfigurationQueryKey>
  >({
    queryKey: get3ConfigurationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].configuration.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3Configuration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['configuration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3ConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3ConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3Configuration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['configuration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3ConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3ConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3ConfigurationCountriesQueryKey(
  options?: Parameters<(typeof client)['3']['configuration']['countries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/configuration/countries', keyArgs] as const
}

export function get3ConfigurationCountriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['configuration']['countries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['countries']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['configuration']['countries']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['configuration']['countries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3ConfigurationCountriesQueryKey>
  >({
    queryKey: get3ConfigurationCountriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].configuration.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3ConfigurationCountries<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['configuration']['countries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['countries']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['configuration']['countries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3ConfigurationCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['configuration']['countries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3ConfigurationCountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3ConfigurationCountries<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['configuration']['countries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['countries']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['configuration']['countries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3ConfigurationCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['configuration']['countries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3ConfigurationCountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3ConfigurationJobsQueryKey() {
  return ['3', '/3/configuration/jobs'] as const
}

export function get3ConfigurationJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['configuration']['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['jobs']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['configuration']['jobs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['configuration']['jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3ConfigurationJobsQueryKey>
  >({
    queryKey: get3ConfigurationJobsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].configuration.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3ConfigurationJobs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['configuration']['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['jobs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['configuration']['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3ConfigurationJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['configuration']['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3ConfigurationJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3ConfigurationJobs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['configuration']['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['jobs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['configuration']['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3ConfigurationJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['configuration']['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3ConfigurationJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3ConfigurationLanguagesQueryKey() {
  return ['3', '/3/configuration/languages'] as const
}

export function get3ConfigurationLanguagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['configuration']['languages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['languages']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['configuration']['languages']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['configuration']['languages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3ConfigurationLanguagesQueryKey>
  >({
    queryKey: get3ConfigurationLanguagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].configuration.languages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3ConfigurationLanguages<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['configuration']['languages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['languages']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['configuration']['languages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3ConfigurationLanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['configuration']['languages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3ConfigurationLanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3ConfigurationLanguages<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['configuration']['languages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['languages']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['configuration']['languages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3ConfigurationLanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['configuration']['languages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3ConfigurationLanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3ConfigurationPrimaryTranslationsQueryKey() {
  return ['3', '/3/configuration/primary_translations'] as const
}

export function get3ConfigurationPrimaryTranslationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['configuration']['primary_translations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['3']['configuration']['primary_translations']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['configuration']['primary_translations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['configuration']['primary_translations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3ConfigurationPrimaryTranslationsQueryKey>
  >({
    queryKey: get3ConfigurationPrimaryTranslationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].configuration.primary_translations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3ConfigurationPrimaryTranslations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['configuration']['primary_translations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['3']['configuration']['primary_translations']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['configuration']['primary_translations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3ConfigurationPrimaryTranslationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['configuration']['primary_translations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3ConfigurationPrimaryTranslationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3ConfigurationPrimaryTranslations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['configuration']['primary_translations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['3']['configuration']['primary_translations']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['configuration']['primary_translations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3ConfigurationPrimaryTranslationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['configuration']['primary_translations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3ConfigurationPrimaryTranslationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3ConfigurationTimezonesQueryKey() {
  return ['3', '/3/configuration/timezones'] as const
}

export function get3ConfigurationTimezonesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['configuration']['timezones']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['timezones']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['configuration']['timezones']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['configuration']['timezones']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3ConfigurationTimezonesQueryKey>
  >({
    queryKey: get3ConfigurationTimezonesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].configuration.timezones.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3ConfigurationTimezones<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['configuration']['timezones']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['timezones']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['configuration']['timezones']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3ConfigurationTimezonesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['configuration']['timezones']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3ConfigurationTimezonesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3ConfigurationTimezones<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['configuration']['timezones']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['timezones']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['configuration']['timezones']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3ConfigurationTimezonesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['configuration']['timezones']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3ConfigurationTimezonesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3CreditCreditIdQueryKey(
  params: Parameters<(typeof client)['3']['credit']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['credit']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/credit/{credit_id}', params, keyArgs] as const
}

export function get3CreditCreditIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['credit']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['credit']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['credit']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['credit']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['credit']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3CreditCreditIdQueryKey>
  >({
    queryKey: get3CreditCreditIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .credit(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3CreditCreditId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['credit']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['credit']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['credit']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['credit']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3CreditCreditIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['credit']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3CreditCreditIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3CreditCreditId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['credit']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['credit']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['credit']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['credit']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3CreditCreditIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['credit']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3CreditCreditIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3DiscoverMovieQueryKey(
  options?: Parameters<(typeof client)['3']['discover']['movie']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/discover/movie', keyArgs] as const
}

export function get3DiscoverMovieQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['discover']['movie']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['discover']['movie']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['discover']['movie']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['discover']['movie']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3DiscoverMovieQueryKey>
  >({
    queryKey: get3DiscoverMovieQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].discover.movie.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3DiscoverMovie<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['discover']['movie']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['discover']['movie']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['discover']['movie']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3DiscoverMovieQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['discover']['movie']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3DiscoverMovieQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3DiscoverMovie<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['discover']['movie']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['discover']['movie']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['discover']['movie']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3DiscoverMovieQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['discover']['movie']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3DiscoverMovieQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3DiscoverTvQueryKey(
  options?: Parameters<(typeof client)['3']['discover']['tv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/discover/tv', keyArgs] as const
}

export function get3DiscoverTvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['discover']['tv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['discover']['tv']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['discover']['tv']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['discover']['tv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3DiscoverTvQueryKey>
  >({
    queryKey: get3DiscoverTvQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].discover.tv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3DiscoverTv<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['discover']['tv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['discover']['tv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['discover']['tv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3DiscoverTvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['discover']['tv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3DiscoverTvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3DiscoverTv<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['discover']['tv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['discover']['tv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['discover']['tv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3DiscoverTvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['discover']['tv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3DiscoverTvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3FindExternalIdQueryKey(
  params: Parameters<(typeof client)['3']['find']>[0],
  options: Parameters<ReturnType<(typeof client)['3']['find']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/find/{external_id}', params, keyArgs] as const
}

export function get3FindExternalIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['find']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['find']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['find']>[0],
  options: Parameters<ReturnType<(typeof client)['3']['find']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['find']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3FindExternalIdQueryKey>
  >({
    queryKey: get3FindExternalIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .find(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3FindExternalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['find']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['find']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['find']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['find']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3FindExternalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['3']['find']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get3FindExternalIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3FindExternalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['find']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['find']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['find']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['find']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3FindExternalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['3']['find']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get3FindExternalIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3GenreMovieListQueryKey(
  options?: Parameters<(typeof client)['3']['genre']['movie']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/genre/movie/list', keyArgs] as const
}

export function get3GenreMovieListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['genre']['movie']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['genre']['movie']['list']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['genre']['movie']['list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['genre']['movie']['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3GenreMovieListQueryKey>
  >({
    queryKey: get3GenreMovieListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].genre.movie.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3GenreMovieList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['genre']['movie']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['genre']['movie']['list']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['genre']['movie']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3GenreMovieListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['genre']['movie']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3GenreMovieListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3GenreMovieList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['genre']['movie']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['genre']['movie']['list']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['genre']['movie']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3GenreMovieListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['genre']['movie']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3GenreMovieListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3GenreTvListQueryKey(
  options?: Parameters<(typeof client)['3']['genre']['tv']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/genre/tv/list', keyArgs] as const
}

export function get3GenreTvListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['genre']['tv']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['genre']['tv']['list']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['genre']['tv']['list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['genre']['tv']['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3GenreTvListQueryKey>
  >({
    queryKey: get3GenreTvListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].genre.tv.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3GenreTvList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['genre']['tv']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['genre']['tv']['list']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['genre']['tv']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3GenreTvListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['genre']['tv']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3GenreTvListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3GenreTvList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['genre']['tv']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['genre']['tv']['list']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['genre']['tv']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3GenreTvListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['genre']['tv']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3GenreTvListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3GuestSessionGuestSessionIdRatedMoviesQueryKey(
  params: Parameters<(typeof client)['3']['guest_session']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/guest_session/{guest_session_id}/rated/movies', params, keyArgs] as const
}

export function get3GuestSessionGuestSessionIdRatedMoviesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['guest_session']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3GuestSessionGuestSessionIdRatedMoviesQueryKey>
  >({
    queryKey: get3GuestSessionGuestSessionIdRatedMoviesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .guest_session(params)
        .rated.movies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3GuestSessionGuestSessionIdRatedMovies<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['guest_session']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3GuestSessionGuestSessionIdRatedMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3GuestSessionGuestSessionIdRatedMoviesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3GuestSessionGuestSessionIdRatedMovies<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['guest_session']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3GuestSessionGuestSessionIdRatedMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3GuestSessionGuestSessionIdRatedMoviesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3GuestSessionGuestSessionIdRatedTvQueryKey(
  params: Parameters<(typeof client)['3']['guest_session']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/guest_session/{guest_session_id}/rated/tv', params, keyArgs] as const
}

export function get3GuestSessionGuestSessionIdRatedTvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['guest_session']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3GuestSessionGuestSessionIdRatedTvQueryKey>
  >({
    queryKey: get3GuestSessionGuestSessionIdRatedTvQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .guest_session(params)
        .rated.tv.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3GuestSessionGuestSessionIdRatedTv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['guest_session']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3GuestSessionGuestSessionIdRatedTvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3GuestSessionGuestSessionIdRatedTvQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3GuestSessionGuestSessionIdRatedTv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['guest_session']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3GuestSessionGuestSessionIdRatedTvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3GuestSessionGuestSessionIdRatedTvQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3GuestSessionGuestSessionIdRatedTvEpisodesQueryKey(
  params: Parameters<(typeof client)['3']['guest_session']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['episodes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/guest_session/{guest_session_id}/rated/tv/episodes', params, keyArgs] as const
}

export function get3GuestSessionGuestSessionIdRatedTvEpisodesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['episodes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['episodes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['guest_session']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['episodes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['episodes']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3GuestSessionGuestSessionIdRatedTvEpisodesQueryKey>
  >({
    queryKey: get3GuestSessionGuestSessionIdRatedTvEpisodesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .guest_session(params)
        .rated.tv.episodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3GuestSessionGuestSessionIdRatedTvEpisodes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['episodes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['episodes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['guest_session']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['episodes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3GuestSessionGuestSessionIdRatedTvEpisodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['episodes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3GuestSessionGuestSessionIdRatedTvEpisodesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3GuestSessionGuestSessionIdRatedTvEpisodes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['episodes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['episodes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['guest_session']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['episodes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3GuestSessionGuestSessionIdRatedTvEpisodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['episodes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3GuestSessionGuestSessionIdRatedTvEpisodesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3KeywordKeywordIdQueryKey(
  params: Parameters<(typeof client)['3']['keyword']>[0],
) {
  return ['3', '/3/keyword/{keyword_id}', params] as const
}

export function get3KeywordKeywordIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['keyword']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['keyword']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3KeywordKeywordIdQueryKey>
  >({
    queryKey: get3KeywordKeywordIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .keyword(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3KeywordKeywordId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['keyword']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3KeywordKeywordIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['keyword']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3KeywordKeywordIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3KeywordKeywordId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['keyword']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3KeywordKeywordIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['keyword']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3KeywordKeywordIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3KeywordKeywordIdMoviesQueryKey(
  params: Parameters<(typeof client)['3']['keyword']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/keyword/{keyword_id}/movies', params, keyArgs] as const
}

export function get3KeywordKeywordIdMoviesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['keyword']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3KeywordKeywordIdMoviesQueryKey>
  >({
    queryKey: get3KeywordKeywordIdMoviesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .keyword(params)
        .movies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3KeywordKeywordIdMovies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['keyword']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3KeywordKeywordIdMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3KeywordKeywordIdMoviesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3KeywordKeywordIdMovies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['keyword']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3KeywordKeywordIdMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3KeywordKeywordIdMoviesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost3ListListIdAddItemMutationKey() {
  return ['3', '/3/list/{list_id}/add_item', 'POST'] as const
}

export function getPost3ListListIdAddItemMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['add_item']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['3']['list']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['add_item']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['3']['list']>['add_item']['post']>[0]
      options: Parameters<ReturnType<(typeof client)['3']['list']>['add_item']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost3ListListIdAddItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['3'].list(params).add_item.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost3ListListIdAddItem<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['add_item']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['3']['list']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['add_item']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['3']['list']>['add_item']['post']>[0]
          options: Parameters<ReturnType<(typeof client)['3']['list']>['add_item']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost3ListListIdAddItemMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get3ListListIdItemStatusQueryKey(
  params: Parameters<(typeof client)['3']['list']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['list']>['item_status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/list/{list_id}/item_status', params, keyArgs] as const
}

export function get3ListListIdItemStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['item_status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['item_status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['list']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['list']>['item_status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['item_status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3ListListIdItemStatusQueryKey>
  >({
    queryKey: get3ListListIdItemStatusQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .list(params)
        .item_status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3ListListIdItemStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['item_status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['item_status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['list']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['item_status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3ListListIdItemStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['list']>['item_status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3ListListIdItemStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3ListListIdItemStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['item_status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['item_status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['list']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['item_status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3ListListIdItemStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['list']>['item_status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3ListListIdItemStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost3ListListIdClearMutationKey() {
  return ['3', '/3/list/{list_id}/clear', 'POST'] as const
}

export function getPost3ListListIdClearMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['clear']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['3']['list']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['clear']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['3']['list']>['clear']['post']>[0]
      options: Parameters<ReturnType<(typeof client)['3']['list']>['clear']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost3ListListIdClearMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['3'].list(params).clear.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost3ListListIdClear<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['clear']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['3']['list']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['clear']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['3']['list']>['clear']['post']>[0]
          options: Parameters<ReturnType<(typeof client)['3']['list']>['clear']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost3ListListIdClearMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost3ListMutationKey() {
  return ['3', '/3/list', 'POST'] as const
}

export function getPost3ListMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['3']['list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['3']['list']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['3']['list']['post']>[0]
      options: Parameters<(typeof client)['3']['list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost3ListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['3'].list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost3List<
  TError = Exclude<Awaited<ReturnType<(typeof client)['3']['list']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['3']['list']['post']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<(typeof client)['3']['list']['post']>[0]
          options: Parameters<(typeof client)['3']['list']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost3ListMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get3ListListIdQueryKey(
  params: Parameters<(typeof client)['3']['list']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['list']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/list/{list_id}', params, keyArgs] as const
}

export function get3ListListIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['list']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['list']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3ListListIdQueryKey>
  >({
    queryKey: get3ListListIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .list(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3ListListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['list']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3ListListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['list']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3ListListIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3ListListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['list']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3ListListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['list']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3ListListIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDelete3ListListIdMutationKey() {
  return ['3', '/3/list/{list_id}', 'DELETE'] as const
}

export function getDelete3ListListIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['3']['list']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['3']['list']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client)['3']['list']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete3ListListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['3'].list(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete3ListListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['3']['list']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['3']['list']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client)['3']['list']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete3ListListIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost3ListListIdRemoveItemMutationKey() {
  return ['3', '/3/list/{list_id}/remove_item', 'POST'] as const
}

export function getPost3ListListIdRemoveItemMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['remove_item']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['3']['list']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['remove_item']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['3']['list']>['remove_item']['post']>[0]
      options: Parameters<ReturnType<(typeof client)['3']['list']>['remove_item']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost3ListListIdRemoveItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['3'].list(params).remove_item.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost3ListListIdRemoveItem<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['remove_item']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['3']['list']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['remove_item']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['3']['list']>['remove_item']['post']>[0]
          options: Parameters<ReturnType<(typeof client)['3']['list']>['remove_item']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost3ListListIdRemoveItemMutationOptions<TError, TOnMutateResult>(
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

export function get3MovieNowPlayingQueryKey(
  options?: Parameters<(typeof client)['3']['movie']['now_playing']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/now_playing', keyArgs] as const
}

export function get3MovieNowPlayingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['movie']['now_playing']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['now_playing']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['movie']['now_playing']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['movie']['now_playing']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3MovieNowPlayingQueryKey>
  >({
    queryKey: get3MovieNowPlayingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].movie.now_playing.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3MovieNowPlaying<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['movie']['now_playing']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['now_playing']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['movie']['now_playing']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieNowPlayingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['movie']['now_playing']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3MovieNowPlayingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3MovieNowPlaying<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['movie']['now_playing']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['now_playing']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['movie']['now_playing']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieNowPlayingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['movie']['now_playing']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3MovieNowPlayingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3MoviePopularQueryKey(
  options?: Parameters<(typeof client)['3']['movie']['popular']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/popular', keyArgs] as const
}

export function get3MoviePopularQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['movie']['popular']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['popular']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['movie']['popular']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['movie']['popular']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3MoviePopularQueryKey>
  >({
    queryKey: get3MoviePopularQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].movie.popular.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3MoviePopular<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['movie']['popular']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['popular']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['movie']['popular']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MoviePopularQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['movie']['popular']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3MoviePopularQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3MoviePopular<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['movie']['popular']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['popular']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['movie']['popular']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MoviePopularQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['movie']['popular']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3MoviePopularQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3MovieTopRatedQueryKey(
  options?: Parameters<(typeof client)['3']['movie']['top_rated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/top_rated', keyArgs] as const
}

export function get3MovieTopRatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['movie']['top_rated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['top_rated']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['movie']['top_rated']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['movie']['top_rated']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3MovieTopRatedQueryKey>
  >({
    queryKey: get3MovieTopRatedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].movie.top_rated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3MovieTopRated<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['movie']['top_rated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['top_rated']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['movie']['top_rated']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieTopRatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['movie']['top_rated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3MovieTopRatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3MovieTopRated<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['movie']['top_rated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['top_rated']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['movie']['top_rated']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieTopRatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['movie']['top_rated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3MovieTopRatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3MovieUpcomingQueryKey(
  options?: Parameters<(typeof client)['3']['movie']['upcoming']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/upcoming', keyArgs] as const
}

export function get3MovieUpcomingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['movie']['upcoming']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['upcoming']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['movie']['upcoming']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['movie']['upcoming']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3MovieUpcomingQueryKey>
  >({
    queryKey: get3MovieUpcomingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].movie.upcoming.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3MovieUpcoming<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['movie']['upcoming']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['upcoming']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['movie']['upcoming']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieUpcomingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['movie']['upcoming']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3MovieUpcomingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3MovieUpcoming<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['movie']['upcoming']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['upcoming']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['movie']['upcoming']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieUpcomingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['movie']['upcoming']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3MovieUpcomingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3MovieMovieIdQueryKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}', params, keyArgs] as const
}

export function get3MovieMovieIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3MovieMovieIdQueryKey>
  >({
    queryKey: get3MovieMovieIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .movie(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3MovieMovieId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3MovieMovieIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3MovieMovieId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3MovieMovieIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3MovieMovieIdAccountStatesQueryKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/account_states', params, keyArgs] as const
}

export function get3MovieMovieIdAccountStatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3MovieMovieIdAccountStatesQueryKey>
  >({
    queryKey: get3MovieMovieIdAccountStatesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .movie(params)
        .account_states.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3MovieMovieIdAccountStates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdAccountStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3MovieMovieIdAccountStatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3MovieMovieIdAccountStates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdAccountStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3MovieMovieIdAccountStatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3MovieMovieIdAlternativeTitlesQueryKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/alternative_titles', params, keyArgs] as const
}

export function get3MovieMovieIdAlternativeTitlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3MovieMovieIdAlternativeTitlesQueryKey>
  >({
    queryKey: get3MovieMovieIdAlternativeTitlesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .movie(params)
        .alternative_titles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3MovieMovieIdAlternativeTitles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdAlternativeTitlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3MovieMovieIdAlternativeTitlesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3MovieMovieIdAlternativeTitles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdAlternativeTitlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3MovieMovieIdAlternativeTitlesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3MovieMovieIdChangesQueryKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/changes', params, keyArgs] as const
}

export function get3MovieMovieIdChangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['changes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['changes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['changes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3MovieMovieIdChangesQueryKey>
  >({
    queryKey: get3MovieMovieIdChangesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .movie(params)
        .changes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3MovieMovieIdChanges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['changes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['changes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3MovieMovieIdChangesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3MovieMovieIdChanges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['changes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['changes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3MovieMovieIdChangesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3MovieMovieIdCreditsQueryKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['credits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/credits', params, keyArgs] as const
}

export function get3MovieMovieIdCreditsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['credits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['credits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3MovieMovieIdCreditsQueryKey>
  >({
    queryKey: get3MovieMovieIdCreditsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .movie(params)
        .credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3MovieMovieIdCredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['credits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['credits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3MovieMovieIdCreditsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3MovieMovieIdCredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['credits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['credits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3MovieMovieIdCreditsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3MovieMovieIdExternalIdsQueryKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
) {
  return ['3', '/3/movie/{movie_id}/external_ids', params] as const
}

export function get3MovieMovieIdExternalIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['external_ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['external_ids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['external_ids']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['external_ids']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3MovieMovieIdExternalIdsQueryKey>
  >({
    queryKey: get3MovieMovieIdExternalIdsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .movie(params)
        .external_ids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3MovieMovieIdExternalIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['external_ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['external_ids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['external_ids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdExternalIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['external_ids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3MovieMovieIdExternalIdsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3MovieMovieIdExternalIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['external_ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['external_ids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['external_ids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdExternalIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['external_ids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3MovieMovieIdExternalIdsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3MovieMovieIdImagesQueryKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['images']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/images', params, keyArgs] as const
}

export function get3MovieMovieIdImagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['images']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['images']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3MovieMovieIdImagesQueryKey>
  >({
    queryKey: get3MovieMovieIdImagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .movie(params)
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3MovieMovieIdImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['images']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3MovieMovieIdImagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3MovieMovieIdImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['images']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3MovieMovieIdImagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3MovieMovieIdKeywordsQueryKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
) {
  return ['3', '/3/movie/{movie_id}/keywords', params] as const
}

export function get3MovieMovieIdKeywordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['keywords']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['keywords']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['keywords']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['keywords']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3MovieMovieIdKeywordsQueryKey>
  >({
    queryKey: get3MovieMovieIdKeywordsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .movie(params)
        .keywords.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3MovieMovieIdKeywords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['keywords']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['keywords']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['keywords']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdKeywordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['keywords']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3MovieMovieIdKeywordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3MovieMovieIdKeywords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['keywords']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['keywords']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['keywords']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdKeywordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['keywords']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3MovieMovieIdKeywordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3MovieLatestQueryKey() {
  return ['3', '/3/movie/latest'] as const
}

export function get3MovieLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['movie']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['latest']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['movie']['latest']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['movie']['latest']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3MovieLatestQueryKey>
  >({
    queryKey: get3MovieLatestQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].movie.latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3MovieLatest<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['movie']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['latest']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['movie']['latest']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['movie']['latest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3MovieLatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3MovieLatest<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['movie']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['latest']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['movie']['latest']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['movie']['latest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3MovieLatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3MovieMovieIdListsQueryKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/lists', params, keyArgs] as const
}

export function get3MovieMovieIdListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['lists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['lists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3MovieMovieIdListsQueryKey>
  >({
    queryKey: get3MovieMovieIdListsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .movie(params)
        .lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3MovieMovieIdLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3MovieMovieIdListsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3MovieMovieIdLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3MovieMovieIdListsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3MovieMovieIdRecommendationsQueryKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/recommendations', params, keyArgs] as const
}

export function get3MovieMovieIdRecommendationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3MovieMovieIdRecommendationsQueryKey>
  >({
    queryKey: get3MovieMovieIdRecommendationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .movie(params)
        .recommendations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3MovieMovieIdRecommendations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdRecommendationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3MovieMovieIdRecommendationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3MovieMovieIdRecommendations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdRecommendationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3MovieMovieIdRecommendationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3MovieMovieIdReleaseDatesQueryKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
) {
  return ['3', '/3/movie/{movie_id}/release_dates', params] as const
}

export function get3MovieMovieIdReleaseDatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['release_dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['release_dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['release_dates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['release_dates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3MovieMovieIdReleaseDatesQueryKey>
  >({
    queryKey: get3MovieMovieIdReleaseDatesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .movie(params)
        .release_dates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3MovieMovieIdReleaseDates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['release_dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['release_dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['release_dates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdReleaseDatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['release_dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3MovieMovieIdReleaseDatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3MovieMovieIdReleaseDates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['release_dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['release_dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['release_dates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdReleaseDatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['release_dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3MovieMovieIdReleaseDatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3MovieMovieIdReviewsQueryKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/reviews', params, keyArgs] as const
}

export function get3MovieMovieIdReviewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3MovieMovieIdReviewsQueryKey>
  >({
    queryKey: get3MovieMovieIdReviewsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .movie(params)
        .reviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3MovieMovieIdReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdReviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3MovieMovieIdReviewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3MovieMovieIdReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdReviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3MovieMovieIdReviewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3MovieMovieIdSimilarQueryKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/similar', params, keyArgs] as const
}

export function get3MovieMovieIdSimilarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['similar']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['similar']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3MovieMovieIdSimilarQueryKey>
  >({
    queryKey: get3MovieMovieIdSimilarQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .movie(params)
        .similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3MovieMovieIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['similar']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdSimilarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3MovieMovieIdSimilarQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3MovieMovieIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['similar']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdSimilarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3MovieMovieIdSimilarQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3MovieMovieIdTranslationsQueryKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
) {
  return ['3', '/3/movie/{movie_id}/translations', params] as const
}

export function get3MovieMovieIdTranslationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['translations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['translations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['translations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['translations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3MovieMovieIdTranslationsQueryKey>
  >({
    queryKey: get3MovieMovieIdTranslationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .movie(params)
        .translations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3MovieMovieIdTranslations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['translations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['translations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['translations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdTranslationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['translations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3MovieMovieIdTranslationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3MovieMovieIdTranslations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['translations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['translations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['translations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdTranslationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['translations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3MovieMovieIdTranslationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3MovieMovieIdVideosQueryKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/videos', params, keyArgs] as const
}

export function get3MovieMovieIdVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['videos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['videos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3MovieMovieIdVideosQueryKey>
  >({
    queryKey: get3MovieMovieIdVideosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .movie(params)
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3MovieMovieIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['videos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['videos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3MovieMovieIdVideosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3MovieMovieIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['videos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['videos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3MovieMovieIdVideosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3MovieMovieIdWatchProvidersQueryKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
) {
  return ['3', '/3/movie/{movie_id}/watch/providers', params] as const
}

export function get3MovieMovieIdWatchProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['watch']['providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['movie']>['watch']['providers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['watch']['providers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['watch']['providers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3MovieMovieIdWatchProvidersQueryKey>
  >({
    queryKey: get3MovieMovieIdWatchProvidersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .movie(params)
        .watch.providers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3MovieMovieIdWatchProviders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['watch']['providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['movie']>['watch']['providers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['movie']>['watch']['providers']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdWatchProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['watch']['providers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3MovieMovieIdWatchProvidersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3MovieMovieIdWatchProviders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['watch']['providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['movie']>['watch']['providers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['movie']>['watch']['providers']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3MovieMovieIdWatchProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['watch']['providers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3MovieMovieIdWatchProvidersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost3MovieMovieIdRatingMutationKey() {
  return ['3', '/3/movie/{movie_id}/rating', 'POST'] as const
}

export function getPost3MovieMovieIdRatingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['rating']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['3']['movie']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['rating']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['3']['movie']>['rating']['post']>[0]
      options: Parameters<ReturnType<(typeof client)['3']['movie']>['rating']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost3MovieMovieIdRatingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['3'].movie(params).rating.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost3MovieMovieIdRating<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['rating']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['rating']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['3']['movie']>['rating']['post']>[0]
          options: Parameters<ReturnType<(typeof client)['3']['movie']>['rating']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost3MovieMovieIdRatingMutationOptions<TError, TOnMutateResult>(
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

export function getDelete3MovieMovieIdRatingMutationKey() {
  return ['3', '/3/movie/{movie_id}/rating', 'DELETE'] as const
}

export function getDelete3MovieMovieIdRatingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['rating']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['3']['movie']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['rating']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['3']['movie']>['rating']['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['3']['movie']>['rating']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete3MovieMovieIdRatingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['3'].movie(params).rating.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete3MovieMovieIdRating<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['rating']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['rating']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['3']['movie']>['rating']['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['3']['movie']>['rating']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete3MovieMovieIdRatingMutationOptions<TError, TOnMutateResult>(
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

export function get3NetworkNetworkIdQueryKey(
  params: Parameters<(typeof client)['3']['network']>[0],
) {
  return ['3', '/3/network/{network_id}', params] as const
}

export function get3NetworkNetworkIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['network']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['network']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3NetworkNetworkIdQueryKey>
  >({
    queryKey: get3NetworkNetworkIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .network(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3NetworkNetworkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['network']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3NetworkNetworkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['network']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3NetworkNetworkIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3NetworkNetworkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['network']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3NetworkNetworkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['network']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3NetworkNetworkIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3NetworkNetworkIdAlternativeNamesQueryKey(
  params: Parameters<(typeof client)['3']['network']>[0],
) {
  return ['3', '/3/network/{network_id}/alternative_names', params] as const
}

export function get3NetworkNetworkIdAlternativeNamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['alternative_names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['network']>['alternative_names']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['network']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['network']>['alternative_names']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['alternative_names']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3NetworkNetworkIdAlternativeNamesQueryKey>
  >({
    queryKey: get3NetworkNetworkIdAlternativeNamesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .network(params)
        .alternative_names.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3NetworkNetworkIdAlternativeNames<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['alternative_names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['network']>['alternative_names']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['network']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['network']>['alternative_names']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3NetworkNetworkIdAlternativeNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['network']>['alternative_names']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3NetworkNetworkIdAlternativeNamesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3NetworkNetworkIdAlternativeNames<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['alternative_names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['network']>['alternative_names']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['network']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['network']>['alternative_names']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3NetworkNetworkIdAlternativeNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['network']>['alternative_names']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3NetworkNetworkIdAlternativeNamesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3NetworkNetworkIdImagesQueryKey(
  params: Parameters<(typeof client)['3']['network']>[0],
) {
  return ['3', '/3/network/{network_id}/images', params] as const
}

export function get3NetworkNetworkIdImagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['network']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['network']>['images']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['images']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3NetworkNetworkIdImagesQueryKey>
  >({
    queryKey: get3NetworkNetworkIdImagesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .network(params)
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3NetworkNetworkIdImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['network']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['images']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3NetworkNetworkIdImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['network']>['images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3NetworkNetworkIdImagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3NetworkNetworkIdImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['network']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['images']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3NetworkNetworkIdImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['network']>['images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3NetworkNetworkIdImagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3PersonPopularQueryKey(
  options?: Parameters<(typeof client)['3']['person']['popular']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/person/popular', keyArgs] as const
}

export function get3PersonPopularQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['person']['popular']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['person']['popular']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['person']['popular']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['person']['popular']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3PersonPopularQueryKey>
  >({
    queryKey: get3PersonPopularQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].person.popular.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3PersonPopular<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['person']['popular']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['person']['popular']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['person']['popular']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3PersonPopularQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['person']['popular']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3PersonPopularQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3PersonPopular<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['person']['popular']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['person']['popular']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['person']['popular']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3PersonPopularQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['person']['popular']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3PersonPopularQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3PersonPersonIdQueryKey(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/person/{person_id}', params, keyArgs] as const
}

export function get3PersonPersonIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3PersonPersonIdQueryKey>
  >({
    queryKey: get3PersonPersonIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .person(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3PersonPersonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3PersonPersonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3PersonPersonIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3PersonPersonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3PersonPersonIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3PersonPersonIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3PersonPersonIdChangesQueryKey(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/person/{person_id}/changes', params, keyArgs] as const
}

export function get3PersonPersonIdChangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['changes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['changes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['changes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3PersonPersonIdChangesQueryKey>
  >({
    queryKey: get3PersonPersonIdChangesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .person(params)
        .changes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3PersonPersonIdChanges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['changes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['changes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3PersonPersonIdChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3PersonPersonIdChangesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3PersonPersonIdChanges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['changes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['changes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3PersonPersonIdChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3PersonPersonIdChangesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3PersonPersonIdCombinedCreditsQueryKey(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/person/{person_id}/combined_credits', params, keyArgs] as const
}

export function get3PersonPersonIdCombinedCreditsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3PersonPersonIdCombinedCreditsQueryKey>
  >({
    queryKey: get3PersonPersonIdCombinedCreditsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .person(params)
        .combined_credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3PersonPersonIdCombinedCredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3PersonPersonIdCombinedCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3PersonPersonIdCombinedCreditsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3PersonPersonIdCombinedCredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3PersonPersonIdCombinedCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3PersonPersonIdCombinedCreditsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3PersonPersonIdExternalIdsQueryKey(
  params: Parameters<(typeof client)['3']['person']>[0],
) {
  return ['3', '/3/person/{person_id}/external_ids', params] as const
}

export function get3PersonPersonIdExternalIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['external_ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['external_ids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['external_ids']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['external_ids']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3PersonPersonIdExternalIdsQueryKey>
  >({
    queryKey: get3PersonPersonIdExternalIdsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .person(params)
        .external_ids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3PersonPersonIdExternalIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['external_ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['external_ids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['external_ids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3PersonPersonIdExternalIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['external_ids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3PersonPersonIdExternalIdsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3PersonPersonIdExternalIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['external_ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['external_ids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['external_ids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3PersonPersonIdExternalIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['external_ids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3PersonPersonIdExternalIdsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3PersonPersonIdImagesQueryKey(
  params: Parameters<(typeof client)['3']['person']>[0],
) {
  return ['3', '/3/person/{person_id}/images', params] as const
}

export function get3PersonPersonIdImagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['images']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['images']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3PersonPersonIdImagesQueryKey>
  >({
    queryKey: get3PersonPersonIdImagesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .person(params)
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3PersonPersonIdImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['images']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3PersonPersonIdImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3PersonPersonIdImagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3PersonPersonIdImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['images']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3PersonPersonIdImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3PersonPersonIdImagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3PersonLatestQueryKey() {
  return ['3', '/3/person/latest'] as const
}

export function get3PersonLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['person']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['person']['latest']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['person']['latest']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['person']['latest']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3PersonLatestQueryKey>
  >({
    queryKey: get3PersonLatestQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].person.latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3PersonLatest<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['person']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['person']['latest']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['person']['latest']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3PersonLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['person']['latest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3PersonLatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3PersonLatest<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['person']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['person']['latest']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['person']['latest']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3PersonLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['person']['latest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3PersonLatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3PersonPersonIdMovieCreditsQueryKey(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/person/{person_id}/movie_credits', params, keyArgs] as const
}

export function get3PersonPersonIdMovieCreditsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3PersonPersonIdMovieCreditsQueryKey>
  >({
    queryKey: get3PersonPersonIdMovieCreditsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .person(params)
        .movie_credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3PersonPersonIdMovieCredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3PersonPersonIdMovieCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3PersonPersonIdMovieCreditsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3PersonPersonIdMovieCredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3PersonPersonIdMovieCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3PersonPersonIdMovieCreditsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3PersonPersonIdTvCreditsQueryKey(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/person/{person_id}/tv_credits', params, keyArgs] as const
}

export function get3PersonPersonIdTvCreditsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3PersonPersonIdTvCreditsQueryKey>
  >({
    queryKey: get3PersonPersonIdTvCreditsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .person(params)
        .tv_credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3PersonPersonIdTvCredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3PersonPersonIdTvCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3PersonPersonIdTvCreditsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3PersonPersonIdTvCredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3PersonPersonIdTvCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3PersonPersonIdTvCreditsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3PersonPersonIdTaggedImagesQueryKey(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/person/{person_id}/tagged_images', params, keyArgs] as const
}

export function get3PersonPersonIdTaggedImagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3PersonPersonIdTaggedImagesQueryKey>
  >({
    queryKey: get3PersonPersonIdTaggedImagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .person(params)
        .tagged_images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3PersonPersonIdTaggedImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3PersonPersonIdTaggedImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3PersonPersonIdTaggedImagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3PersonPersonIdTaggedImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3PersonPersonIdTaggedImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3PersonPersonIdTaggedImagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3PersonPersonIdTranslationsQueryKey(
  params: Parameters<(typeof client)['3']['person']>[0],
) {
  return ['3', '/3/person/{person_id}/translations', params] as const
}

export function get3PersonPersonIdTranslationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['translations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['translations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['translations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['translations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3PersonPersonIdTranslationsQueryKey>
  >({
    queryKey: get3PersonPersonIdTranslationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .person(params)
        .translations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3PersonPersonIdTranslations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['translations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['translations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['translations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3PersonPersonIdTranslationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['translations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3PersonPersonIdTranslationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3PersonPersonIdTranslations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['translations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['translations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['translations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3PersonPersonIdTranslationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['translations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3PersonPersonIdTranslationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3ReviewReviewIdQueryKey(params: Parameters<(typeof client)['3']['review']>[0]) {
  return ['3', '/3/review/{review_id}', params] as const
}

export function get3ReviewReviewIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['review']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['review']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['review']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['review']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['review']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3ReviewReviewIdQueryKey>
  >({
    queryKey: get3ReviewReviewIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .review(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3ReviewReviewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['review']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['review']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['review']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['review']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3ReviewReviewIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['review']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3ReviewReviewIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3ReviewReviewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['review']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['review']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['review']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['review']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3ReviewReviewIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['review']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3ReviewReviewIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3SearchCollectionQueryKey(
  options: Parameters<(typeof client)['3']['search']['collection']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/search/collection', keyArgs] as const
}

export function get3SearchCollectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['search']['collection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['collection']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['3']['search']['collection']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['search']['collection']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3SearchCollectionQueryKey>
  >({
    queryKey: get3SearchCollectionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].search.collection.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3SearchCollection<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['search']['collection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['collection']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['search']['collection']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3SearchCollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['3']['search']['collection']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get3SearchCollectionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3SearchCollection<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['search']['collection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['collection']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['search']['collection']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3SearchCollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['3']['search']['collection']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get3SearchCollectionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3SearchCompanyQueryKey(
  options: Parameters<(typeof client)['3']['search']['company']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/search/company', keyArgs] as const
}

export function get3SearchCompanyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['search']['company']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['company']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['3']['search']['company']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['search']['company']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3SearchCompanyQueryKey>
  >({
    queryKey: get3SearchCompanyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].search.company.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3SearchCompany<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['search']['company']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['company']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['search']['company']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3SearchCompanyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['3']['search']['company']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get3SearchCompanyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3SearchCompany<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['search']['company']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['company']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['search']['company']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3SearchCompanyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['3']['search']['company']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get3SearchCompanyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3SearchKeywordQueryKey(
  options: Parameters<(typeof client)['3']['search']['keyword']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/search/keyword', keyArgs] as const
}

export function get3SearchKeywordQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['search']['keyword']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['keyword']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['3']['search']['keyword']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['search']['keyword']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3SearchKeywordQueryKey>
  >({
    queryKey: get3SearchKeywordQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].search.keyword.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3SearchKeyword<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['search']['keyword']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['keyword']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['search']['keyword']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3SearchKeywordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['3']['search']['keyword']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get3SearchKeywordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3SearchKeyword<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['search']['keyword']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['keyword']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['search']['keyword']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3SearchKeywordQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['3']['search']['keyword']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get3SearchKeywordQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3SearchMovieQueryKey(
  options: Parameters<(typeof client)['3']['search']['movie']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/search/movie', keyArgs] as const
}

export function get3SearchMovieQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['search']['movie']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['movie']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['3']['search']['movie']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['search']['movie']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3SearchMovieQueryKey>
  >({
    queryKey: get3SearchMovieQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].search.movie.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3SearchMovie<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['search']['movie']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['movie']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['search']['movie']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3SearchMovieQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['3']['search']['movie']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get3SearchMovieQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3SearchMovie<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['search']['movie']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['movie']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['search']['movie']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3SearchMovieQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['3']['search']['movie']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get3SearchMovieQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3SearchMultiQueryKey(
  options: Parameters<(typeof client)['3']['search']['multi']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/search/multi', keyArgs] as const
}

export function get3SearchMultiQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['search']['multi']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['multi']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['3']['search']['multi']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['search']['multi']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3SearchMultiQueryKey>
  >({
    queryKey: get3SearchMultiQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].search.multi.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3SearchMulti<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['search']['multi']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['multi']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['search']['multi']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3SearchMultiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['3']['search']['multi']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get3SearchMultiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3SearchMulti<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['search']['multi']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['multi']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['search']['multi']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3SearchMultiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['3']['search']['multi']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get3SearchMultiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3SearchPersonQueryKey(
  options: Parameters<(typeof client)['3']['search']['person']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/search/person', keyArgs] as const
}

export function get3SearchPersonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['search']['person']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['person']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['3']['search']['person']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['search']['person']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3SearchPersonQueryKey>
  >({
    queryKey: get3SearchPersonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].search.person.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3SearchPerson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['search']['person']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['person']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['search']['person']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3SearchPersonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['3']['search']['person']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get3SearchPersonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3SearchPerson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['search']['person']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['person']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['search']['person']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3SearchPersonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['3']['search']['person']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get3SearchPersonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3SearchTvQueryKey(
  options: Parameters<(typeof client)['3']['search']['tv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/search/tv', keyArgs] as const
}

export function get3SearchTvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['search']['tv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['3']['search']['tv']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['3']['search']['tv']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['search']['tv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3SearchTvQueryKey>
  >({
    queryKey: get3SearchTvQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].search.tv.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3SearchTv<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['search']['tv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['3']['search']['tv']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['search']['tv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3SearchTvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['3']['search']['tv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...get3SearchTvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3SearchTv<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['search']['tv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['3']['search']['tv']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['search']['tv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3SearchTvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['3']['search']['tv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...get3SearchTvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3TrendingAllTimeWindowQueryKey(
  params: Parameters<(typeof client)['3']['trending']['all']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['trending']['all']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/trending/all/{time_window}', params, keyArgs] as const
}

export function get3TrendingAllTimeWindowQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['all']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['all']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['trending']['all']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['trending']['all']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['all']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TrendingAllTimeWindowQueryKey>
  >({
    queryKey: get3TrendingAllTimeWindowQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].trending
        .all(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TrendingAllTimeWindow<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['all']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['all']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['trending']['all']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['all']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TrendingAllTimeWindowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['trending']['all']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TrendingAllTimeWindowQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TrendingAllTimeWindow<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['all']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['all']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['trending']['all']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['all']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TrendingAllTimeWindowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['trending']['all']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TrendingAllTimeWindowQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TrendingMovieTimeWindowQueryKey(
  params: Parameters<(typeof client)['3']['trending']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['trending']['movie']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/trending/movie/{time_window}', params, keyArgs] as const
}

export function get3TrendingMovieTimeWindowQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['movie']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['movie']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['trending']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['trending']['movie']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['movie']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TrendingMovieTimeWindowQueryKey>
  >({
    queryKey: get3TrendingMovieTimeWindowQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].trending
        .movie(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TrendingMovieTimeWindow<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['movie']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['movie']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['trending']['movie']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['movie']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TrendingMovieTimeWindowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['trending']['movie']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TrendingMovieTimeWindowQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TrendingMovieTimeWindow<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['movie']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['movie']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['trending']['movie']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['movie']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TrendingMovieTimeWindowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['trending']['movie']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TrendingMovieTimeWindowQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TrendingPersonTimeWindowQueryKey(
  params: Parameters<(typeof client)['3']['trending']['person']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['trending']['person']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/trending/person/{time_window}', params, keyArgs] as const
}

export function get3TrendingPersonTimeWindowQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['person']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['person']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['trending']['person']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['trending']['person']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['person']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TrendingPersonTimeWindowQueryKey>
  >({
    queryKey: get3TrendingPersonTimeWindowQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].trending
        .person(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TrendingPersonTimeWindow<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['person']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['person']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['trending']['person']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['person']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TrendingPersonTimeWindowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['trending']['person']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TrendingPersonTimeWindowQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TrendingPersonTimeWindow<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['person']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['person']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['trending']['person']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['person']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TrendingPersonTimeWindowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['trending']['person']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TrendingPersonTimeWindowQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TrendingTvTimeWindowQueryKey(
  params: Parameters<(typeof client)['3']['trending']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['trending']['tv']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/trending/tv/{time_window}', params, keyArgs] as const
}

export function get3TrendingTvTimeWindowQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['tv']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['tv']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['trending']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['trending']['tv']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['tv']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TrendingTvTimeWindowQueryKey>
  >({
    queryKey: get3TrendingTvTimeWindowQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].trending
        .tv(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TrendingTvTimeWindow<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['tv']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['tv']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['trending']['tv']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['tv']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TrendingTvTimeWindowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['trending']['tv']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TrendingTvTimeWindowQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TrendingTvTimeWindow<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['tv']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['tv']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['trending']['tv']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['tv']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TrendingTvTimeWindowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['trending']['tv']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TrendingTvTimeWindowQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvAiringTodayQueryKey(
  options?: Parameters<(typeof client)['3']['tv']['airing_today']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/airing_today', keyArgs] as const
}

export function get3TvAiringTodayQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['tv']['airing_today']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['airing_today']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['tv']['airing_today']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['tv']['airing_today']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvAiringTodayQueryKey>
  >({
    queryKey: get3TvAiringTodayQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].tv.airing_today.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3TvAiringToday<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['tv']['airing_today']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['airing_today']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['tv']['airing_today']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvAiringTodayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['tv']['airing_today']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3TvAiringTodayQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3TvAiringToday<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['tv']['airing_today']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['airing_today']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['tv']['airing_today']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvAiringTodayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['tv']['airing_today']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3TvAiringTodayQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3TvOnTheAirQueryKey(
  options?: Parameters<(typeof client)['3']['tv']['on_the_air']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/on_the_air', keyArgs] as const
}

export function get3TvOnTheAirQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['tv']['on_the_air']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['on_the_air']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['tv']['on_the_air']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['tv']['on_the_air']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvOnTheAirQueryKey>
  >({
    queryKey: get3TvOnTheAirQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].tv.on_the_air.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3TvOnTheAir<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['tv']['on_the_air']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['on_the_air']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['tv']['on_the_air']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvOnTheAirQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['tv']['on_the_air']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3TvOnTheAirQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3TvOnTheAir<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['tv']['on_the_air']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['on_the_air']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['tv']['on_the_air']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvOnTheAirQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['tv']['on_the_air']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3TvOnTheAirQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3TvPopularQueryKey(
  options?: Parameters<(typeof client)['3']['tv']['popular']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/popular', keyArgs] as const
}

export function get3TvPopularQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['tv']['popular']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['popular']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['tv']['popular']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['tv']['popular']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvPopularQueryKey>
  >({
    queryKey: get3TvPopularQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].tv.popular.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3TvPopular<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['tv']['popular']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['popular']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['tv']['popular']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvPopularQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['tv']['popular']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3TvPopularQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3TvPopular<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['tv']['popular']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['popular']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['tv']['popular']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvPopularQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['tv']['popular']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3TvPopularQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3TvTopRatedQueryKey(
  options?: Parameters<(typeof client)['3']['tv']['top_rated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/top_rated', keyArgs] as const
}

export function get3TvTopRatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['tv']['top_rated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['top_rated']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['tv']['top_rated']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['tv']['top_rated']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvTopRatedQueryKey>
  >({
    queryKey: get3TvTopRatedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].tv.top_rated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3TvTopRated<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['tv']['top_rated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['top_rated']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['tv']['top_rated']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvTopRatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['tv']['top_rated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3TvTopRatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3TvTopRated<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['tv']['top_rated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['top_rated']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['tv']['top_rated']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvTopRatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['tv']['top_rated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3TvTopRatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3TvSeriesIdQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}', params, keyArgs] as const
}

export function get3TvSeriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdQueryKey>
  >({
    queryKey: get3TvSeriesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3TvSeriesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3TvSeriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3TvSeriesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3TvSeriesIdAccountStatesQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/account_states', params, keyArgs] as const
}

export function get3TvSeriesIdAccountStatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdAccountStatesQueryKey>
  >({
    queryKey: get3TvSeriesIdAccountStatesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .account_states.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdAccountStates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdAccountStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdAccountStatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdAccountStates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdAccountStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdAccountStatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeriesIdAggregateCreditsQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/aggregate_credits', params, keyArgs] as const
}

export function get3TvSeriesIdAggregateCreditsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdAggregateCreditsQueryKey>
  >({
    queryKey: get3TvSeriesIdAggregateCreditsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .aggregate_credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdAggregateCredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdAggregateCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdAggregateCreditsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdAggregateCredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdAggregateCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdAggregateCreditsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeriesIdAlternativeTitlesQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
) {
  return ['3', '/3/tv/{series_id}/alternative_titles', params] as const
}

export function get3TvSeriesIdAlternativeTitlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['alternative_titles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['alternative_titles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['alternative_titles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['alternative_titles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdAlternativeTitlesQueryKey>
  >({
    queryKey: get3TvSeriesIdAlternativeTitlesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .alternative_titles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdAlternativeTitles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['alternative_titles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['alternative_titles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['alternative_titles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdAlternativeTitlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['alternative_titles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdAlternativeTitlesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdAlternativeTitles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['alternative_titles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['alternative_titles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['alternative_titles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdAlternativeTitlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['alternative_titles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdAlternativeTitlesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeriesIdChangesQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/changes', params, keyArgs] as const
}

export function get3TvSeriesIdChangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['changes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['changes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['changes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdChangesQueryKey>
  >({
    queryKey: get3TvSeriesIdChangesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .changes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdChanges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['changes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['changes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3TvSeriesIdChangesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdChanges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['changes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['changes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3TvSeriesIdChangesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3TvSeriesIdContentRatingsQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
) {
  return ['3', '/3/tv/{series_id}/content_ratings', params] as const
}

export function get3TvSeriesIdContentRatingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['content_ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['content_ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['content_ratings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['content_ratings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdContentRatingsQueryKey>
  >({
    queryKey: get3TvSeriesIdContentRatingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .content_ratings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdContentRatings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['content_ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['content_ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['content_ratings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdContentRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['content_ratings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdContentRatingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdContentRatings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['content_ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['content_ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['content_ratings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdContentRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['content_ratings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdContentRatingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeriesIdCreditsQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['credits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/credits', params, keyArgs] as const
}

export function get3TvSeriesIdCreditsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['credits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['credits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdCreditsQueryKey>
  >({
    queryKey: get3TvSeriesIdCreditsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdCredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['credits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['credits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3TvSeriesIdCreditsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdCredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['credits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['credits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['credits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3TvSeriesIdCreditsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3TvSeriesIdEpisodeGroupsQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
) {
  return ['3', '/3/tv/{series_id}/episode_groups', params] as const
}

export function get3TvSeriesIdEpisodeGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['episode_groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['episode_groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['episode_groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['episode_groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdEpisodeGroupsQueryKey>
  >({
    queryKey: get3TvSeriesIdEpisodeGroupsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .episode_groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdEpisodeGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['episode_groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['episode_groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['episode_groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdEpisodeGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['episode_groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdEpisodeGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdEpisodeGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['episode_groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['episode_groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['episode_groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdEpisodeGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['episode_groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdEpisodeGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeriesIdExternalIdsQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
) {
  return ['3', '/3/tv/{series_id}/external_ids', params] as const
}

export function get3TvSeriesIdExternalIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['external_ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['external_ids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['external_ids']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['external_ids']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdExternalIdsQueryKey>
  >({
    queryKey: get3TvSeriesIdExternalIdsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .external_ids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdExternalIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['external_ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['external_ids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['external_ids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdExternalIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['external_ids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdExternalIdsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdExternalIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['external_ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['external_ids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['external_ids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdExternalIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['external_ids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdExternalIdsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeriesIdImagesQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['images']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/images', params, keyArgs] as const
}

export function get3TvSeriesIdImagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['images']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['images']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdImagesQueryKey>
  >({
    queryKey: get3TvSeriesIdImagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['images']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3TvSeriesIdImagesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['images']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3TvSeriesIdImagesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3TvSeriesIdKeywordsQueryKey(params: Parameters<(typeof client)['3']['tv']>[0]) {
  return ['3', '/3/tv/{series_id}/keywords', params] as const
}

export function get3TvSeriesIdKeywordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['keywords']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['keywords']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['keywords']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['keywords']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdKeywordsQueryKey>
  >({
    queryKey: get3TvSeriesIdKeywordsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .keywords.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdKeywords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['keywords']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['keywords']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['keywords']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdKeywordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['keywords']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdKeywordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdKeywords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['keywords']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['keywords']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['keywords']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdKeywordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['keywords']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdKeywordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvLatestQueryKey() {
  return ['3', '/3/tv/latest'] as const
}

export function get3TvLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['tv']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['3']['tv']['latest']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['3']['tv']['latest']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['tv']['latest']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvLatestQueryKey>
  >({
    queryKey: get3TvLatestQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].tv.latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3TvLatest<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['tv']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['3']['tv']['latest']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['tv']['latest']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['tv']['latest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3TvLatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3TvLatest<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['tv']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['3']['tv']['latest']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['tv']['latest']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['tv']['latest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3TvLatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3TvSeriesIdListsQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/lists', params, keyArgs] as const
}

export function get3TvSeriesIdListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['lists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['lists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdListsQueryKey>
  >({
    queryKey: get3TvSeriesIdListsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3TvSeriesIdListsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3TvSeriesIdListsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3TvSeriesIdRecommendationsQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/recommendations', params, keyArgs] as const
}

export function get3TvSeriesIdRecommendationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdRecommendationsQueryKey>
  >({
    queryKey: get3TvSeriesIdRecommendationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .recommendations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdRecommendations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdRecommendationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdRecommendationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdRecommendations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdRecommendationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdRecommendationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeriesIdReviewsQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/reviews', params, keyArgs] as const
}

export function get3TvSeriesIdReviewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdReviewsQueryKey>
  >({
    queryKey: get3TvSeriesIdReviewsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .reviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdReviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3TvSeriesIdReviewsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdReviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3TvSeriesIdReviewsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3TvSeriesIdScreenedTheatricallyQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
) {
  return ['3', '/3/tv/{series_id}/screened_theatrically', params] as const
}

export function get3TvSeriesIdScreenedTheatricallyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['screened_theatrically']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['screened_theatrically']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['screened_theatrically']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['screened_theatrically']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdScreenedTheatricallyQueryKey>
  >({
    queryKey: get3TvSeriesIdScreenedTheatricallyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .screened_theatrically.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdScreenedTheatrically<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['screened_theatrically']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['screened_theatrically']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['screened_theatrically']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdScreenedTheatricallyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['screened_theatrically']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdScreenedTheatricallyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdScreenedTheatrically<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['screened_theatrically']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['screened_theatrically']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['screened_theatrically']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdScreenedTheatricallyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['screened_theatrically']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdScreenedTheatricallyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeriesIdSimilarQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/similar', params, keyArgs] as const
}

export function get3TvSeriesIdSimilarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['similar']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['similar']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdSimilarQueryKey>
  >({
    queryKey: get3TvSeriesIdSimilarQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['similar']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSimilarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3TvSeriesIdSimilarQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['similar']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSimilarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3TvSeriesIdSimilarQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3TvSeriesIdTranslationsQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
) {
  return ['3', '/3/tv/{series_id}/translations', params] as const
}

export function get3TvSeriesIdTranslationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['translations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['translations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['translations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['translations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdTranslationsQueryKey>
  >({
    queryKey: get3TvSeriesIdTranslationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .translations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdTranslations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['translations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['translations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['translations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdTranslationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['translations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdTranslationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdTranslations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['translations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['translations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['translations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdTranslationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['translations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdTranslationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeriesIdVideosQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/videos', params, keyArgs] as const
}

export function get3TvSeriesIdVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['videos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['videos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdVideosQueryKey>
  >({
    queryKey: get3TvSeriesIdVideosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['videos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['videos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3TvSeriesIdVideosQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdVideos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['videos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['videos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['videos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3TvSeriesIdVideosQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3TvSeriesIdWatchProvidersQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
) {
  return ['3', '/3/tv/{series_id}/watch/providers', params] as const
}

export function get3TvSeriesIdWatchProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['watch']['providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['watch']['providers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['watch']['providers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['watch']['providers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdWatchProvidersQueryKey>
  >({
    queryKey: get3TvSeriesIdWatchProvidersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .watch.providers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdWatchProviders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['watch']['providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['watch']['providers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['watch']['providers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdWatchProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['watch']['providers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdWatchProvidersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdWatchProviders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['watch']['providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['watch']['providers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['watch']['providers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdWatchProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['watch']['providers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdWatchProvidersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost3TvSeriesIdRatingMutationKey() {
  return ['3', '/3/tv/{series_id}/rating', 'POST'] as const
}

export function getPost3TvSeriesIdRatingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['rating']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['3']['tv']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['rating']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['3']['tv']>['rating']['post']>[0]
      options: Parameters<ReturnType<(typeof client)['3']['tv']>['rating']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost3TvSeriesIdRatingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['3'].tv(params).rating.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost3TvSeriesIdRating<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['rating']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['rating']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['3']['tv']>['rating']['post']>[0]
          options: Parameters<ReturnType<(typeof client)['3']['tv']>['rating']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost3TvSeriesIdRatingMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete3TvSeriesIdRatingMutationKey() {
  return ['3', '/3/tv/{series_id}/rating', 'DELETE'] as const
}

export function getDelete3TvSeriesIdRatingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['rating']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['3']['tv']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['rating']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['3']['tv']>['rating']['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['3']['tv']>['rating']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete3TvSeriesIdRatingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['3'].tv(params).rating.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete3TvSeriesIdRating<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['rating']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['rating']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['3']['tv']>['rating']['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['3']['tv']>['rating']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete3TvSeriesIdRatingMutationOptions<TError, TOnMutateResult>(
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

export function get3TvSeriesIdSeasonSeasonNumberQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/season/{season_number}', params, params2, keyArgs] as const
}

export function get3TvSeriesIdSeasonSeasonNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberQueryKey>
  >({
    queryKey: get3TvSeriesIdSeasonSeasonNumberQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .season(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdSeasonSeasonNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdSeasonSeasonNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberAccountStatesQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['account_states']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/account_states',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberAccountStatesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['account_states']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['account_states']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['account_states']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['account_states']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberAccountStatesQueryKey>
  >({
    queryKey: get3TvSeriesIdSeasonSeasonNumberAccountStatesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .season(params2)
        .account_states.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdSeasonSeasonNumberAccountStates<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['account_states']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['account_states']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['account_states']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberAccountStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['account_states']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberAccountStatesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdSeasonSeasonNumberAccountStates<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['account_states']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['account_states']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['account_states']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberAccountStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['account_states']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberAccountStatesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberAggregateCreditsQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['aggregate_credits']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/aggregate_credits',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberAggregateCreditsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['aggregate_credits']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['aggregate_credits']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['aggregate_credits']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['aggregate_credits']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberAggregateCreditsQueryKey>
  >({
    queryKey: get3TvSeriesIdSeasonSeasonNumberAggregateCreditsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .season(params2)
        .aggregate_credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdSeasonSeasonNumberAggregateCredits<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['aggregate_credits']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['aggregate_credits']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['3']['tv']>['season']
              >['aggregate_credits']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberAggregateCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['aggregate_credits']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberAggregateCreditsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdSeasonSeasonNumberAggregateCredits<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['aggregate_credits']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['aggregate_credits']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['3']['tv']>['season']
              >['aggregate_credits']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberAggregateCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['aggregate_credits']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberAggregateCreditsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeasonSeasonIdChangesQueryKey(
  params: Parameters<(typeof client)['3']['tv']['season']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/season/{season_id}/changes', params, keyArgs] as const
}

export function get3TvSeasonSeasonIdChangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']['season']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeasonSeasonIdChangesQueryKey>
  >({
    queryKey: get3TvSeasonSeasonIdChangesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].tv
        .season(params)
        .changes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeasonSeasonIdChanges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']['season']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeasonSeasonIdChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeasonSeasonIdChangesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeasonSeasonIdChanges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']['season']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeasonSeasonIdChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeasonSeasonIdChangesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberCreditsQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['credits']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/credits',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberCreditsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['credits']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['credits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['credits']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['credits']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberCreditsQueryKey>
  >({
    queryKey: get3TvSeriesIdSeasonSeasonNumberCreditsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .season(params2)
        .credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdSeasonSeasonNumberCredits<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['credits']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['credits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['credits']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['credits']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberCreditsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdSeasonSeasonNumberCredits<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['credits']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['credits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['credits']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['credits']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberCreditsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberExternalIdsQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
) {
  return ['3', '/3/tv/{series_id}/season/{season_number}/external_ids', params, params2] as const
}

export function get3TvSeriesIdSeasonSeasonNumberExternalIdsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['external_ids']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['external_ids']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['external_ids']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['external_ids']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberExternalIdsQueryKey>
  >({
    queryKey: get3TvSeriesIdSeasonSeasonNumberExternalIdsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .season(params2)
        .external_ids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdSeasonSeasonNumberExternalIds<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['external_ids']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['external_ids']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['external_ids']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberExternalIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['external_ids']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberExternalIdsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdSeasonSeasonNumberExternalIds<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['external_ids']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['external_ids']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['external_ids']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberExternalIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['external_ids']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberExternalIdsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberImagesQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['images']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/season/{season_number}/images', params, params2, keyArgs] as const
}

export function get3TvSeriesIdSeasonSeasonNumberImagesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['images']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['images']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['images']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['images']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberImagesQueryKey>
  >({
    queryKey: get3TvSeriesIdSeasonSeasonNumberImagesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .season(params2)
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdSeasonSeasonNumberImages<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['images']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['images']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['images']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['images']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberImagesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdSeasonSeasonNumberImages<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['images']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['images']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['images']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['images']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberImagesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberTranslationsQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
) {
  return ['3', '/3/tv/{series_id}/season/{season_number}/translations', params, params2] as const
}

export function get3TvSeriesIdSeasonSeasonNumberTranslationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['translations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['translations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['translations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['translations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberTranslationsQueryKey>
  >({
    queryKey: get3TvSeriesIdSeasonSeasonNumberTranslationsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .season(params2)
        .translations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdSeasonSeasonNumberTranslations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['translations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['translations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['translations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberTranslationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['translations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberTranslationsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdSeasonSeasonNumberTranslations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['translations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['translations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['translations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberTranslationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['translations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberTranslationsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberVideosQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['videos']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/season/{season_number}/videos', params, params2, keyArgs] as const
}

export function get3TvSeriesIdSeasonSeasonNumberVideosQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['videos']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['videos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['videos']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['videos']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberVideosQueryKey>
  >({
    queryKey: get3TvSeriesIdSeasonSeasonNumberVideosQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .season(params2)
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdSeasonSeasonNumberVideos<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['videos']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['videos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['videos']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['videos']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberVideosQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdSeasonSeasonNumberVideos<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['videos']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['videos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['videos']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['videos']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberVideosQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberWatchProvidersQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['watch']['providers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/watch/providers',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberWatchProvidersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['watch']['providers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['watch']['providers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['watch']['providers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['watch']['providers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberWatchProvidersQueryKey>
  >({
    queryKey: get3TvSeriesIdSeasonSeasonNumberWatchProvidersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .season(params2)
        .watch.providers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdSeasonSeasonNumberWatchProviders<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['watch']['providers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['watch']['providers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['3']['tv']>['season']
              >['watch']['providers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberWatchProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['watch']['providers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberWatchProvidersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdSeasonSeasonNumberWatchProviders<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['watch']['providers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['watch']['providers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['3']['tv']>['season']
              >['watch']['providers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberWatchProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['watch']['providers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberWatchProvidersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberQueryKey>
  >({
    queryKey: get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .season(params2)
        .episode(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumber<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumber<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStatesQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
    >['account_states']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/account_states',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStatesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['account_states']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['account_states']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
    >['account_states']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
          >['account_states']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStatesQueryKey>
  >({
    queryKey: get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStatesQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .season(params2)
        .episode(params3)
        .account_states.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStates<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['account_states']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['account_states']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
              >['account_states']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
      >['account_states']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStatesQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStates<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['account_states']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['account_states']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
              >['account_states']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
      >['account_states']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStatesQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvEpisodeEpisodeIdChangesQueryKey(
  params: Parameters<(typeof client)['3']['tv']['episode']>[0],
) {
  return ['3', '/3/tv/episode/{episode_id}/changes', params] as const
}

export function get3TvEpisodeEpisodeIdChangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode']>['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']['episode']>['changes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']['episode']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']['episode']>['changes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode']>['changes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvEpisodeEpisodeIdChangesQueryKey>
  >({
    queryKey: get3TvEpisodeEpisodeIdChangesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].tv
        .episode(params)
        .changes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvEpisodeEpisodeIdChanges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode']>['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']['episode']>['changes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']['episode']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode']>['changes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvEpisodeEpisodeIdChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']['episode']>['changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvEpisodeEpisodeIdChangesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvEpisodeEpisodeIdChanges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode']>['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']['episode']>['changes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']['episode']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode']>['changes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvEpisodeEpisodeIdChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']['episode']>['changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvEpisodeEpisodeIdChangesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCreditsQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
    >['credits']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/credits',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCreditsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['credits']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['credits']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
    >['credits']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
          >['credits']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCreditsQueryKey>
  >({
    queryKey: get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCreditsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .season(params2)
        .episode(params3)
        .credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCredits<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['credits']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['credits']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
              >['credits']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
      >['credits']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCreditsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCredits<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['credits']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['credits']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
              >['credits']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCreditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
      >['credits']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCreditsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIdsQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
) {
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/external_ids',
    params,
    params2,
    params3,
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIdsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['external_ids']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['external_ids']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
    >['external_ids']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
          >['external_ids']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIdsQueryKey>
  >({
    queryKey: get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIdsQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .season(params2)
        .episode(params3)
        .external_ids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIds<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['external_ids']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['external_ids']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
              >['external_ids']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
      >['external_ids']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIdsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIds<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['external_ids']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['external_ids']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
              >['external_ids']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
      >['external_ids']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIdsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImagesQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
    >['images']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/images',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImagesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['images']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['images']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
    >['images']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
          >['images']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImagesQueryKey>
  >({
    queryKey: get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImagesQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .season(params2)
        .episode(params3)
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImages<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['images']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['images']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
              >['images']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
      >['images']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImagesQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImages<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['images']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['images']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
              >['images']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
      >['images']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImagesQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslationsQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
) {
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/translations',
    params,
    params2,
    params3,
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['translations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['translations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
    >['translations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
          >['translations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslationsQueryKey>
  >({
    queryKey: get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslationsQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .season(params2)
        .episode(params3)
        .translations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['translations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['translations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
              >['translations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
      >['translations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslationsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['translations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['translations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
              >['translations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
      >['translations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslationsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideosQueryKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
    >['videos']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/videos',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideosQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['videos']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['videos']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
    >['videos']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
          >['videos']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideosQueryKey>
  >({
    queryKey: get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideosQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3']
        .tv(params)
        .season(params2)
        .episode(params3)
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideos<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['videos']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['videos']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
              >['videos']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
      >['videos']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideosQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideos<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['videos']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['videos']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
              >['videos']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
      >['videos']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideosQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRatingMutationKey() {
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/rating',
    'POST',
  ] as const
}

export function getPost3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRatingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['rating']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
          >['rating']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['rating']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['rating']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRatingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['3']
        .tv(params)
        .season(params2)
        .episode(params3)
        .rating.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRating<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['rating']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
              >['rating']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
            >['rating']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
            >['rating']['post']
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
  const mutationDefaults =
    getPost3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRatingMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRatingMutationKey() {
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/rating',
    'DELETE',
  ] as const
}

export function getDelete3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRatingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['rating']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
          >['rating']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['rating']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['rating']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRatingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['3']
        .tv(params)
        .season(params2)
        .episode(params3)
        .rating.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRating<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
        >['rating']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
              >['rating']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
            >['rating']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
            >['rating']['delete']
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
  const mutationDefaults =
    getDelete3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRatingMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get3TvEpisodeGroupTvEpisodeGroupIdQueryKey(
  params: Parameters<(typeof client)['3']['tv']['episode_group']>[0],
) {
  return ['3', '/3/tv/episode_group/{tv_episode_group_id}', params] as const
}

export function get3TvEpisodeGroupTvEpisodeGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode_group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode_group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']['episode_group']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']['episode_group']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode_group']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3TvEpisodeGroupTvEpisodeGroupIdQueryKey>
  >({
    queryKey: get3TvEpisodeGroupTvEpisodeGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].tv
        .episode_group(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use3TvEpisodeGroupTvEpisodeGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode_group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode_group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']['episode_group']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode_group']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvEpisodeGroupTvEpisodeGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']['episode_group']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get3TvEpisodeGroupTvEpisodeGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense3TvEpisodeGroupTvEpisodeGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode_group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode_group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']['episode_group']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode_group']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3TvEpisodeGroupTvEpisodeGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']['episode_group']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get3TvEpisodeGroupTvEpisodeGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get3WatchProvidersRegionsQueryKey(
  options?: Parameters<(typeof client)['3']['watch']['providers']['regions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/watch/providers/regions', keyArgs] as const
}

export function get3WatchProvidersRegionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['watch']['providers']['regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['watch']['providers']['regions']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['watch']['providers']['regions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['watch']['providers']['regions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3WatchProvidersRegionsQueryKey>
  >({
    queryKey: get3WatchProvidersRegionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].watch.providers.regions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3WatchProvidersRegions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['watch']['providers']['regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['watch']['providers']['regions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['watch']['providers']['regions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3WatchProvidersRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['watch']['providers']['regions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3WatchProvidersRegionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3WatchProvidersRegions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['watch']['providers']['regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['watch']['providers']['regions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['watch']['providers']['regions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3WatchProvidersRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['watch']['providers']['regions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3WatchProvidersRegionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3WatchProvidersMovieQueryKey(
  options?: Parameters<(typeof client)['3']['watch']['providers']['movie']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/watch/providers/movie', keyArgs] as const
}

export function get3WatchProvidersMovieQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['watch']['providers']['movie']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['watch']['providers']['movie']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['watch']['providers']['movie']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['watch']['providers']['movie']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3WatchProvidersMovieQueryKey>
  >({
    queryKey: get3WatchProvidersMovieQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].watch.providers.movie.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3WatchProvidersMovie<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['watch']['providers']['movie']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['watch']['providers']['movie']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['watch']['providers']['movie']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3WatchProvidersMovieQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['watch']['providers']['movie']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3WatchProvidersMovieQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3WatchProvidersMovie<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['watch']['providers']['movie']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['watch']['providers']['movie']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['watch']['providers']['movie']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3WatchProvidersMovieQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['watch']['providers']['movie']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3WatchProvidersMovieQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get3WatchProvidersTvQueryKey(
  options?: Parameters<(typeof client)['3']['watch']['providers']['tv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/watch/providers/tv', keyArgs] as const
}

export function get3WatchProvidersTvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['watch']['providers']['tv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['watch']['providers']['tv']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['3']['watch']['providers']['tv']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['watch']['providers']['tv']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get3WatchProvidersTvQueryKey>
  >({
    queryKey: get3WatchProvidersTvQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['3'].watch.providers.tv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use3WatchProvidersTv<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['watch']['providers']['tv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['watch']['providers']['tv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['watch']['providers']['tv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3WatchProvidersTvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['watch']['providers']['tv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get3WatchProvidersTvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense3WatchProvidersTv<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['3']['watch']['providers']['tv']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['watch']['providers']['tv']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['3']['watch']['providers']['tv']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get3WatchProvidersTvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['watch']['providers']['tv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get3WatchProvidersTvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
