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

export function get_3Key() {
  return ['3'] as const
}

export function get3AuthenticationQueryKey() {
  return ['3', '/3/authentication'] as const
}

export function get3AuthenticationQueryOptions(
  options?: Parameters<(typeof client)['3']['authentication']['get']>[0],
) {
  return {
    queryKey: get3AuthenticationQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].authentication.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['authentication']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['authentication']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3AuthenticationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['authentication']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3AuthenticationQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].authentication.get({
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

export function get3AccountAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}', toValue(params), keyArgs] as const
}

export function get3AccountAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['get']>[0],
) {
  return {
    queryKey: computed(() => get3AccountAccountIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .account(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3AccountAccountIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get3AccountAccountIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .account(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>) {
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
      const { data, error } = await client['3']
        .account(toValue(params))
        .favorite.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>) {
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
      const { data, error } = await client['3']
        .account(toValue(params))
        .watchlist.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['3']['account']>['watchlist']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['3']['account']>['watchlist']['post']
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}/favorite/movies', toValue(params), keyArgs] as const
}

export function get3AccountAccountIdFavoriteMoviesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']>[0],
) {
  return {
    queryKey: computed(() => get3AccountAccountIdFavoriteMoviesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .account(toValue(params))
        .favorite.movies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3AccountAccountIdFavoriteMoviesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3AccountAccountIdFavoriteMoviesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .account(toValue(params))
          .favorite.movies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3AccountAccountIdFavoriteTvQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}/favorite/tv', toValue(params), keyArgs] as const
}

export function get3AccountAccountIdFavoriteTvQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>[0],
) {
  return {
    queryKey: computed(() => get3AccountAccountIdFavoriteTvQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .account(toValue(params))
        .favorite.tv.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3AccountAccountIdFavoriteTvQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3AccountAccountIdFavoriteTvQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .account(toValue(params))
          .favorite.tv.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3AccountAccountIdListsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}/lists', toValue(params), keyArgs] as const
}

export function get3AccountAccountIdListsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['lists']['get']>[0],
) {
  return {
    queryKey: computed(() => get3AccountAccountIdListsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .account(toValue(params))
        .lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['lists']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['lists']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3AccountAccountIdListsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3AccountAccountIdListsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .account(toValue(params))
          .lists.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3AccountAccountIdRatedMoviesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}/rated/movies', toValue(params), keyArgs] as const
}

export function get3AccountAccountIdRatedMoviesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>[0],
) {
  return {
    queryKey: computed(() => get3AccountAccountIdRatedMoviesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .account(toValue(params))
        .rated.movies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3AccountAccountIdRatedMoviesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3AccountAccountIdRatedMoviesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .account(toValue(params))
          .rated.movies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3AccountAccountIdRatedTvQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}/rated/tv', toValue(params), keyArgs] as const
}

export function get3AccountAccountIdRatedTvQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>[0],
) {
  return {
    queryKey: computed(() => get3AccountAccountIdRatedTvQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .account(toValue(params))
        .rated.tv.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3AccountAccountIdRatedTvQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3AccountAccountIdRatedTvQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .account(toValue(params))
          .rated.tv.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3AccountAccountIdRatedTvEpisodesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}/rated/tv/episodes', toValue(params), keyArgs] as const
}

export function get3AccountAccountIdRatedTvEpisodesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get3AccountAccountIdRatedTvEpisodesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .account(toValue(params))
        .rated.tv.episodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3AccountAccountIdRatedTvEpisodesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3AccountAccountIdRatedTvEpisodesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .account(toValue(params))
          .rated.tv.episodes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3AccountAccountIdWatchlistMoviesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}/watchlist/movies', toValue(params), keyArgs] as const
}

export function get3AccountAccountIdWatchlistMoviesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get3AccountAccountIdWatchlistMoviesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .account(toValue(params))
        .watchlist.movies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3AccountAccountIdWatchlistMoviesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3AccountAccountIdWatchlistMoviesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .account(toValue(params))
          .watchlist.movies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3AccountAccountIdWatchlistTvQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}/watchlist/tv', toValue(params), keyArgs] as const
}

export function get3AccountAccountIdWatchlistTvQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>[0],
) {
  return {
    queryKey: computed(() => get3AccountAccountIdWatchlistTvQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .account(toValue(params))
        .watchlist.tv.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['account']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3AccountAccountIdWatchlistTvQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3AccountAccountIdWatchlistTvQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .account(toValue(params))
          .watchlist.tv.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3AuthenticationGuestSessionNewQueryKey() {
  return ['3', '/3/authentication/guest_session/new'] as const
}

export function get3AuthenticationGuestSessionNewQueryOptions(
  options?: Parameters<(typeof client)['3']['authentication']['guest_session']['new']['get']>[0],
) {
  return {
    queryKey: get3AuthenticationGuestSessionNewQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].authentication.guest_session.new.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['3']['authentication']['guest_session']['new']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['3']['authentication']['guest_session']['new']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3AuthenticationGuestSessionNewQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: get3AuthenticationGuestSessionNewQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].authentication.guest_session.new.get({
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

export function get3AuthenticationTokenNewQueryKey() {
  return ['3', '/3/authentication/token/new'] as const
}

export function get3AuthenticationTokenNewQueryOptions(
  options?: Parameters<(typeof client)['3']['authentication']['token']['new']['get']>[0],
) {
  return {
    queryKey: get3AuthenticationTokenNewQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].authentication.token.new.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['authentication']['token']['new']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['authentication']['token']['new']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3AuthenticationTokenNewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['authentication']['token']['new']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3AuthenticationTokenNewQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].authentication.token.new.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['authentication']['session']['new']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['3']['authentication']['session']['new']['post']>[0]
            options?: Parameters<
              (typeof client)['3']['authentication']['session']['new']['post']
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function get3CertificationMovieListQueryOptions(
  options?: Parameters<(typeof client)['3']['certification']['movie']['list']['get']>[0],
) {
  return {
    queryKey: get3CertificationMovieListQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].certification.movie.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['certification']['movie']['list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['certification']['movie']['list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3CertificationMovieListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['certification']['movie']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3CertificationMovieListQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].certification.movie.list.get({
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

export function get3CertificationTvListQueryKey() {
  return ['3', '/3/certification/tv/list'] as const
}

export function get3CertificationTvListQueryOptions(
  options?: Parameters<(typeof client)['3']['certification']['tv']['list']['get']>[0],
) {
  return {
    queryKey: get3CertificationTvListQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].certification.tv.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['certification']['tv']['list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['certification']['tv']['list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3CertificationTvListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['certification']['tv']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3CertificationTvListQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].certification.tv.list.get({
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

export function get3MovieChangesQueryKey(
  options?: Parameters<(typeof client)['3']['movie']['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/changes', keyArgs] as const
}

export function get3MovieChangesQueryOptions(
  options?: Parameters<(typeof client)['3']['movie']['changes']['get']>[0],
) {
  return {
    queryKey: get3MovieChangesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].movie.changes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['movie']['changes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['movie']['changes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3MovieChangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['movie']['changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3MovieChangesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].movie.changes.get({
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

export function get3PersonChangesQueryKey(
  options?: Parameters<(typeof client)['3']['person']['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/person/changes', keyArgs] as const
}

export function get3PersonChangesQueryOptions(
  options?: Parameters<(typeof client)['3']['person']['changes']['get']>[0],
) {
  return {
    queryKey: get3PersonChangesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].person.changes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['person']['changes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['person']['changes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3PersonChangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['person']['changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3PersonChangesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].person.changes.get({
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

export function get3TvChangesQueryKey(
  options?: Parameters<(typeof client)['3']['tv']['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/changes', keyArgs] as const
}

export function get3TvChangesQueryOptions(
  options?: Parameters<(typeof client)['3']['tv']['changes']['get']>[0],
) {
  return {
    queryKey: get3TvChangesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].tv.changes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['tv']['changes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['tv']['changes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvChangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['tv']['changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3TvChangesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].tv.changes.get({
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

export function get3CollectionCollectionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['collection']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['collection']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/collection/{collection_id}', toValue(params), keyArgs] as const
}

export function get3CollectionCollectionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['collection']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['collection']>['get']>[0],
) {
  return {
    queryKey: computed(() => get3CollectionCollectionIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .collection(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['collection']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3CollectionCollectionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3CollectionCollectionIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .collection(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3CollectionCollectionIdImagesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['collection']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['collection']>['images']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/collection/{collection_id}/images', toValue(params), keyArgs] as const
}

export function get3CollectionCollectionIdImagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['collection']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['collection']>['images']['get']>[0],
) {
  return {
    queryKey: computed(() => get3CollectionCollectionIdImagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .collection(toValue(params))
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['collection']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['images']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['images']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3CollectionCollectionIdImagesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3CollectionCollectionIdImagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .collection(toValue(params))
          .images.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3CollectionCollectionIdTranslationsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['collection']>[0]>,
) {
  return ['3', '/3/collection/{collection_id}/translations', toValue(params)] as const
}

export function get3CollectionCollectionIdTranslationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['collection']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['collection']>['translations']['get']>[0],
) {
  return {
    queryKey: computed(() => get3CollectionCollectionIdTranslationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .collection(toValue(params))
        .translations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['collection']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['collection']>['translations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['collection']>['translations']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3CollectionCollectionIdTranslationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3CollectionCollectionIdTranslationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .collection(toValue(params))
          .translations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3CompanyCompanyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['company']>[0]>,
) {
  return ['3', '/3/company/{company_id}', toValue(params)] as const
}

export function get3CompanyCompanyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['company']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['company']>['get']>[0],
) {
  return {
    queryKey: computed(() => get3CompanyCompanyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .company(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['company']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3CompanyCompanyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['company']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get3CompanyCompanyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .company(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3CompanyCompanyIdAlternativeNamesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['company']>[0]>,
) {
  return ['3', '/3/company/{company_id}/alternative_names', toValue(params)] as const
}

export function get3CompanyCompanyIdAlternativeNamesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['company']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['company']>['alternative_names']['get']>[0],
) {
  return {
    queryKey: computed(() => get3CompanyCompanyIdAlternativeNamesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .company(toValue(params))
        .alternative_names.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['company']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['company']>['alternative_names']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['company']>['alternative_names']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3CompanyCompanyIdAlternativeNamesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3CompanyCompanyIdAlternativeNamesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .company(toValue(params))
          .alternative_names.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3CompanyCompanyIdImagesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['company']>[0]>,
) {
  return ['3', '/3/company/{company_id}/images', toValue(params)] as const
}

export function get3CompanyCompanyIdImagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['company']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['company']>['images']['get']>[0],
) {
  return {
    queryKey: computed(() => get3CompanyCompanyIdImagesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .company(toValue(params))
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['company']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['images']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['images']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3CompanyCompanyIdImagesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3CompanyCompanyIdImagesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .company(toValue(params))
          .images.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3ConfigurationQueryKey() {
  return ['3', '/3/configuration'] as const
}

export function get3ConfigurationQueryOptions(
  options?: Parameters<(typeof client)['3']['configuration']['get']>[0],
) {
  return {
    queryKey: get3ConfigurationQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].configuration.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['configuration']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['configuration']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3ConfigurationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['configuration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3ConfigurationQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].configuration.get({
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

export function get3ConfigurationCountriesQueryKey(
  options?: Parameters<(typeof client)['3']['configuration']['countries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/configuration/countries', keyArgs] as const
}

export function get3ConfigurationCountriesQueryOptions(
  options?: Parameters<(typeof client)['3']['configuration']['countries']['get']>[0],
) {
  return {
    queryKey: get3ConfigurationCountriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].configuration.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['configuration']['countries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['configuration']['countries']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3ConfigurationCountriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['configuration']['countries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3ConfigurationCountriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].configuration.countries.get({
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

export function get3ConfigurationJobsQueryKey() {
  return ['3', '/3/configuration/jobs'] as const
}

export function get3ConfigurationJobsQueryOptions(
  options?: Parameters<(typeof client)['3']['configuration']['jobs']['get']>[0],
) {
  return {
    queryKey: get3ConfigurationJobsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].configuration.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['configuration']['jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['configuration']['jobs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3ConfigurationJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['configuration']['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3ConfigurationJobsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].configuration.jobs.get({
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

export function get3ConfigurationLanguagesQueryKey() {
  return ['3', '/3/configuration/languages'] as const
}

export function get3ConfigurationLanguagesQueryOptions(
  options?: Parameters<(typeof client)['3']['configuration']['languages']['get']>[0],
) {
  return {
    queryKey: get3ConfigurationLanguagesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].configuration.languages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['configuration']['languages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['configuration']['languages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3ConfigurationLanguagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['configuration']['languages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3ConfigurationLanguagesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].configuration.languages.get({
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

export function get3ConfigurationPrimaryTranslationsQueryKey() {
  return ['3', '/3/configuration/primary_translations'] as const
}

export function get3ConfigurationPrimaryTranslationsQueryOptions(
  options?: Parameters<(typeof client)['3']['configuration']['primary_translations']['get']>[0],
) {
  return {
    queryKey: get3ConfigurationPrimaryTranslationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].configuration.primary_translations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['3']['configuration']['primary_translations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['3']['configuration']['primary_translations']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3ConfigurationPrimaryTranslationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: get3ConfigurationPrimaryTranslationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].configuration.primary_translations.get({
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

export function get3ConfigurationTimezonesQueryKey() {
  return ['3', '/3/configuration/timezones'] as const
}

export function get3ConfigurationTimezonesQueryOptions(
  options?: Parameters<(typeof client)['3']['configuration']['timezones']['get']>[0],
) {
  return {
    queryKey: get3ConfigurationTimezonesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].configuration.timezones.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['configuration']['timezones']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['configuration']['timezones']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3ConfigurationTimezonesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['configuration']['timezones']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3ConfigurationTimezonesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].configuration.timezones.get({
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

export function get3CreditCreditIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['credit']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['credit']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/credit/{credit_id}', toValue(params), keyArgs] as const
}

export function get3CreditCreditIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['credit']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['credit']>['get']>[0],
) {
  return {
    queryKey: computed(() => get3CreditCreditIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .credit(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['credit']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['credit']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['credit']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3CreditCreditIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['credit']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get3CreditCreditIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .credit(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3DiscoverMovieQueryKey(
  options?: Parameters<(typeof client)['3']['discover']['movie']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/discover/movie', keyArgs] as const
}

export function get3DiscoverMovieQueryOptions(
  options?: Parameters<(typeof client)['3']['discover']['movie']['get']>[0],
) {
  return {
    queryKey: get3DiscoverMovieQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].discover.movie.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['discover']['movie']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['discover']['movie']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3DiscoverMovieQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['discover']['movie']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3DiscoverMovieQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].discover.movie.get({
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

export function get3DiscoverTvQueryKey(
  options?: Parameters<(typeof client)['3']['discover']['tv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/discover/tv', keyArgs] as const
}

export function get3DiscoverTvQueryOptions(
  options?: Parameters<(typeof client)['3']['discover']['tv']['get']>[0],
) {
  return {
    queryKey: get3DiscoverTvQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].discover.tv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['discover']['tv']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['discover']['tv']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3DiscoverTvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['discover']['tv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3DiscoverTvQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].discover.tv.get({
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

export function get3FindExternalIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['find']>[0]>,
  options: Parameters<ReturnType<(typeof client)['3']['find']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/find/{external_id}', toValue(params), keyArgs] as const
}

export function get3FindExternalIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['find']>[0]>,
  options: Parameters<ReturnType<(typeof client)['3']['find']>['get']>[0],
) {
  return {
    queryKey: computed(() => get3FindExternalIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .find(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['find']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['find']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['find']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3FindExternalIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['3']['find']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get3FindExternalIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .find(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3GenreMovieListQueryKey(
  options?: Parameters<(typeof client)['3']['genre']['movie']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/genre/movie/list', keyArgs] as const
}

export function get3GenreMovieListQueryOptions(
  options?: Parameters<(typeof client)['3']['genre']['movie']['list']['get']>[0],
) {
  return {
    queryKey: get3GenreMovieListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].genre.movie.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['genre']['movie']['list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['genre']['movie']['list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3GenreMovieListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['genre']['movie']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3GenreMovieListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].genre.movie.list.get({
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

export function get3GenreTvListQueryKey(
  options?: Parameters<(typeof client)['3']['genre']['tv']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/genre/tv/list', keyArgs] as const
}

export function get3GenreTvListQueryOptions(
  options?: Parameters<(typeof client)['3']['genre']['tv']['list']['get']>[0],
) {
  return {
    queryKey: get3GenreTvListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].genre.tv.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['genre']['tv']['list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['genre']['tv']['list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3GenreTvListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['genre']['tv']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3GenreTvListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].genre.tv.list.get({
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

export function get3GuestSessionGuestSessionIdRatedMoviesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['guest_session']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '3',
    '/3/guest_session/{guest_session_id}/rated/movies',
    toValue(params),
    keyArgs,
  ] as const
}

export function get3GuestSessionGuestSessionIdRatedMoviesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['guest_session']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get3GuestSessionGuestSessionIdRatedMoviesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .guest_session(toValue(params))
        .rated.movies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['guest_session']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3GuestSessionGuestSessionIdRatedMoviesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get3GuestSessionGuestSessionIdRatedMoviesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .guest_session(toValue(params))
          .rated.movies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3GuestSessionGuestSessionIdRatedTvQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['guest_session']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/guest_session/{guest_session_id}/rated/tv', toValue(params), keyArgs] as const
}

export function get3GuestSessionGuestSessionIdRatedTvQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['guest_session']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>[0],
) {
  return {
    queryKey: computed(() => get3GuestSessionGuestSessionIdRatedTvQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .guest_session(toValue(params))
        .rated.tv.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['guest_session']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3GuestSessionGuestSessionIdRatedTvQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get3GuestSessionGuestSessionIdRatedTvQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .guest_session(toValue(params))
          .rated.tv.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3GuestSessionGuestSessionIdRatedTvEpisodesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['guest_session']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['episodes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '3',
    '/3/guest_session/{guest_session_id}/rated/tv/episodes',
    toValue(params),
    keyArgs,
  ] as const
}

export function get3GuestSessionGuestSessionIdRatedTvEpisodesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['guest_session']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['episodes']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get3GuestSessionGuestSessionIdRatedTvEpisodesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .guest_session(toValue(params))
        .rated.tv.episodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['guest_session']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['episodes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3GuestSessionGuestSessionIdRatedTvEpisodesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get3GuestSessionGuestSessionIdRatedTvEpisodesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .guest_session(toValue(params))
          .rated.tv.episodes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3KeywordKeywordIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['keyword']>[0]>,
) {
  return ['3', '/3/keyword/{keyword_id}', toValue(params)] as const
}

export function get3KeywordKeywordIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['keyword']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['keyword']>['get']>[0],
) {
  return {
    queryKey: computed(() => get3KeywordKeywordIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .keyword(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['keyword']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3KeywordKeywordIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['keyword']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get3KeywordKeywordIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .keyword(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3KeywordKeywordIdMoviesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['keyword']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/keyword/{keyword_id}/movies', toValue(params), keyArgs] as const
}

export function get3KeywordKeywordIdMoviesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['keyword']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>[0],
) {
  return {
    queryKey: computed(() => get3KeywordKeywordIdMoviesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .keyword(toValue(params))
        .movies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['keyword']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3KeywordKeywordIdMoviesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3KeywordKeywordIdMoviesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .keyword(toValue(params))
          .movies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['3']['list']>[0]>) {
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
      const { data, error } = await client['3'].list(toValue(params)).add_item.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['list']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['list']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['list']>['item_status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/list/{list_id}/item_status', toValue(params), keyArgs] as const
}

export function get3ListListIdItemStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['list']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['list']>['item_status']['get']>[0],
) {
  return {
    queryKey: computed(() => get3ListListIdItemStatusQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .list(toValue(params))
        .item_status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['list']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['item_status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['item_status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3ListListIdItemStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3ListListIdItemStatusQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .list(toValue(params))
          .item_status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['3']['list']>[0]>) {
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
      const { data, error } = await client['3'].list(toValue(params)).clear.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['list']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['list']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['3']['list']['post']>[0]
            options: Parameters<(typeof client)['3']['list']['post']>[1]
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['list']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['list']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/list/{list_id}', toValue(params), keyArgs] as const
}

export function get3ListListIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['list']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['list']>['get']>[0],
) {
  return {
    queryKey: computed(() => get3ListListIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .list(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['list']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3ListListIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['list']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get3ListListIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .list(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['3']['list']>[0]>) {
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
      const { data, error } = await client['3'].list(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['list']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['3']['list']>[0]>) {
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
      const { data, error } = await client['3']
        .list(toValue(params))
        .remove_item.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['list']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function get3MovieNowPlayingQueryOptions(
  options?: Parameters<(typeof client)['3']['movie']['now_playing']['get']>[0],
) {
  return {
    queryKey: get3MovieNowPlayingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].movie.now_playing.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['movie']['now_playing']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['movie']['now_playing']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3MovieNowPlayingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['movie']['now_playing']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3MovieNowPlayingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].movie.now_playing.get({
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

export function get3MoviePopularQueryKey(
  options?: Parameters<(typeof client)['3']['movie']['popular']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/popular', keyArgs] as const
}

export function get3MoviePopularQueryOptions(
  options?: Parameters<(typeof client)['3']['movie']['popular']['get']>[0],
) {
  return {
    queryKey: get3MoviePopularQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].movie.popular.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['movie']['popular']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['movie']['popular']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3MoviePopularQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['movie']['popular']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3MoviePopularQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].movie.popular.get({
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

export function get3MovieTopRatedQueryKey(
  options?: Parameters<(typeof client)['3']['movie']['top_rated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/top_rated', keyArgs] as const
}

export function get3MovieTopRatedQueryOptions(
  options?: Parameters<(typeof client)['3']['movie']['top_rated']['get']>[0],
) {
  return {
    queryKey: get3MovieTopRatedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].movie.top_rated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['movie']['top_rated']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['movie']['top_rated']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3MovieTopRatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['movie']['top_rated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3MovieTopRatedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].movie.top_rated.get({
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

export function get3MovieUpcomingQueryKey(
  options?: Parameters<(typeof client)['3']['movie']['upcoming']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/upcoming', keyArgs] as const
}

export function get3MovieUpcomingQueryOptions(
  options?: Parameters<(typeof client)['3']['movie']['upcoming']['get']>[0],
) {
  return {
    queryKey: get3MovieUpcomingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].movie.upcoming.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['movie']['upcoming']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['movie']['upcoming']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3MovieUpcomingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['movie']['upcoming']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3MovieUpcomingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].movie.upcoming.get({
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

export function get3MovieMovieIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}', toValue(params), keyArgs] as const
}

export function get3MovieMovieIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['get']>[0],
) {
  return {
    queryKey: computed(() => get3MovieMovieIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .movie(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3MovieMovieIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get3MovieMovieIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .movie(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3MovieMovieIdAccountStatesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/account_states', toValue(params), keyArgs] as const
}

export function get3MovieMovieIdAccountStatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>[0],
) {
  return {
    queryKey: computed(() => get3MovieMovieIdAccountStatesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .movie(toValue(params))
        .account_states.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3MovieMovieIdAccountStatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3MovieMovieIdAccountStatesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .movie(toValue(params))
          .account_states.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3MovieMovieIdAlternativeTitlesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/alternative_titles', toValue(params), keyArgs] as const
}

export function get3MovieMovieIdAlternativeTitlesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>[0],
) {
  return {
    queryKey: computed(() => get3MovieMovieIdAlternativeTitlesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .movie(toValue(params))
        .alternative_titles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3MovieMovieIdAlternativeTitlesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3MovieMovieIdAlternativeTitlesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .movie(toValue(params))
          .alternative_titles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3MovieMovieIdChangesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/changes', toValue(params), keyArgs] as const
}

export function get3MovieMovieIdChangesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['changes']['get']>[0],
) {
  return {
    queryKey: computed(() => get3MovieMovieIdChangesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .movie(toValue(params))
        .changes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['changes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['changes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3MovieMovieIdChangesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3MovieMovieIdChangesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .movie(toValue(params))
          .changes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3MovieMovieIdCreditsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['credits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/credits', toValue(params), keyArgs] as const
}

export function get3MovieMovieIdCreditsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['credits']['get']>[0],
) {
  return {
    queryKey: computed(() => get3MovieMovieIdCreditsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .movie(toValue(params))
        .credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['credits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['credits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3MovieMovieIdCreditsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3MovieMovieIdCreditsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .movie(toValue(params))
          .credits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3MovieMovieIdExternalIdsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
) {
  return ['3', '/3/movie/{movie_id}/external_ids', toValue(params)] as const
}

export function get3MovieMovieIdExternalIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['external_ids']['get']>[0],
) {
  return {
    queryKey: computed(() => get3MovieMovieIdExternalIdsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .movie(toValue(params))
        .external_ids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['external_ids']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['external_ids']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3MovieMovieIdExternalIdsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3MovieMovieIdExternalIdsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .movie(toValue(params))
          .external_ids.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3MovieMovieIdImagesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['images']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/images', toValue(params), keyArgs] as const
}

export function get3MovieMovieIdImagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['images']['get']>[0],
) {
  return {
    queryKey: computed(() => get3MovieMovieIdImagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .movie(toValue(params))
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['images']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['images']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3MovieMovieIdImagesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3MovieMovieIdImagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .movie(toValue(params))
          .images.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3MovieMovieIdKeywordsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
) {
  return ['3', '/3/movie/{movie_id}/keywords', toValue(params)] as const
}

export function get3MovieMovieIdKeywordsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['keywords']['get']>[0],
) {
  return {
    queryKey: computed(() => get3MovieMovieIdKeywordsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .movie(toValue(params))
        .keywords.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['keywords']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['keywords']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3MovieMovieIdKeywordsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3MovieMovieIdKeywordsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .movie(toValue(params))
          .keywords.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3MovieLatestQueryKey() {
  return ['3', '/3/movie/latest'] as const
}

export function get3MovieLatestQueryOptions(
  options?: Parameters<(typeof client)['3']['movie']['latest']['get']>[0],
) {
  return {
    queryKey: get3MovieLatestQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].movie.latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['movie']['latest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['movie']['latest']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3MovieLatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['movie']['latest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3MovieLatestQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].movie.latest.get({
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

export function get3MovieMovieIdListsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/lists', toValue(params), keyArgs] as const
}

export function get3MovieMovieIdListsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['lists']['get']>[0],
) {
  return {
    queryKey: computed(() => get3MovieMovieIdListsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .movie(toValue(params))
        .lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['lists']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['lists']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3MovieMovieIdListsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get3MovieMovieIdListsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .movie(toValue(params))
          .lists.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3MovieMovieIdRecommendationsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/recommendations', toValue(params), keyArgs] as const
}

export function get3MovieMovieIdRecommendationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>[0],
) {
  return {
    queryKey: computed(() => get3MovieMovieIdRecommendationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .movie(toValue(params))
        .recommendations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3MovieMovieIdRecommendationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3MovieMovieIdRecommendationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .movie(toValue(params))
          .recommendations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3MovieMovieIdReleaseDatesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
) {
  return ['3', '/3/movie/{movie_id}/release_dates', toValue(params)] as const
}

export function get3MovieMovieIdReleaseDatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['release_dates']['get']>[0],
) {
  return {
    queryKey: computed(() => get3MovieMovieIdReleaseDatesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .movie(toValue(params))
        .release_dates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['release_dates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['release_dates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3MovieMovieIdReleaseDatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3MovieMovieIdReleaseDatesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .movie(toValue(params))
          .release_dates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3MovieMovieIdReviewsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/reviews', toValue(params), keyArgs] as const
}

export function get3MovieMovieIdReviewsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>[0],
) {
  return {
    queryKey: computed(() => get3MovieMovieIdReviewsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .movie(toValue(params))
        .reviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3MovieMovieIdReviewsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3MovieMovieIdReviewsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .movie(toValue(params))
          .reviews.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3MovieMovieIdSimilarQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/similar', toValue(params), keyArgs] as const
}

export function get3MovieMovieIdSimilarQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['similar']['get']>[0],
) {
  return {
    queryKey: computed(() => get3MovieMovieIdSimilarQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .movie(toValue(params))
        .similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['similar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['similar']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3MovieMovieIdSimilarQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3MovieMovieIdSimilarQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .movie(toValue(params))
          .similar.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3MovieMovieIdTranslationsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
) {
  return ['3', '/3/movie/{movie_id}/translations', toValue(params)] as const
}

export function get3MovieMovieIdTranslationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['translations']['get']>[0],
) {
  return {
    queryKey: computed(() => get3MovieMovieIdTranslationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .movie(toValue(params))
        .translations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['translations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['translations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3MovieMovieIdTranslationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3MovieMovieIdTranslationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .movie(toValue(params))
          .translations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3MovieMovieIdVideosQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/videos', toValue(params), keyArgs] as const
}

export function get3MovieMovieIdVideosQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['videos']['get']>[0],
) {
  return {
    queryKey: computed(() => get3MovieMovieIdVideosQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .movie(toValue(params))
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['videos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['videos']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3MovieMovieIdVideosQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3MovieMovieIdVideosQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .movie(toValue(params))
          .videos.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3MovieMovieIdWatchProvidersQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
) {
  return ['3', '/3/movie/{movie_id}/watch/providers', toValue(params)] as const
}

export function get3MovieMovieIdWatchProvidersQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['watch']['providers']['get']>[0],
) {
  return {
    queryKey: computed(() => get3MovieMovieIdWatchProvidersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .movie(toValue(params))
        .watch.providers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['movie']>['watch']['providers']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['movie']>['watch']['providers']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3MovieMovieIdWatchProvidersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3MovieMovieIdWatchProvidersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .movie(toValue(params))
          .watch.providers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>) {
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
      const { data, error } = await client['3'].movie(toValue(params)).rating.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>) {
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
      const { data, error } = await client['3'].movie(toValue(params)).rating.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['movie']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['network']>[0]>,
) {
  return ['3', '/3/network/{network_id}', toValue(params)] as const
}

export function get3NetworkNetworkIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['network']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['network']>['get']>[0],
) {
  return {
    queryKey: computed(() => get3NetworkNetworkIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .network(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['network']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3NetworkNetworkIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['network']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get3NetworkNetworkIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .network(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3NetworkNetworkIdAlternativeNamesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['network']>[0]>,
) {
  return ['3', '/3/network/{network_id}/alternative_names', toValue(params)] as const
}

export function get3NetworkNetworkIdAlternativeNamesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['network']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['network']>['alternative_names']['get']>[0],
) {
  return {
    queryKey: computed(() => get3NetworkNetworkIdAlternativeNamesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .network(toValue(params))
        .alternative_names.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['network']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['network']>['alternative_names']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['network']>['alternative_names']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3NetworkNetworkIdAlternativeNamesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3NetworkNetworkIdAlternativeNamesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .network(toValue(params))
          .alternative_names.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3NetworkNetworkIdImagesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['network']>[0]>,
) {
  return ['3', '/3/network/{network_id}/images', toValue(params)] as const
}

export function get3NetworkNetworkIdImagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['network']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['network']>['images']['get']>[0],
) {
  return {
    queryKey: computed(() => get3NetworkNetworkIdImagesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .network(toValue(params))
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['network']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['images']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['images']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3NetworkNetworkIdImagesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3NetworkNetworkIdImagesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .network(toValue(params))
          .images.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function get3PersonPopularQueryOptions(
  options?: Parameters<(typeof client)['3']['person']['popular']['get']>[0],
) {
  return {
    queryKey: get3PersonPopularQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].person.popular.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['person']['popular']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['person']['popular']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3PersonPopularQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['person']['popular']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3PersonPopularQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].person.popular.get({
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

export function get3PersonPersonIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/person/{person_id}', toValue(params), keyArgs] as const
}

export function get3PersonPersonIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['get']>[0],
) {
  return {
    queryKey: computed(() => get3PersonPersonIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .person(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3PersonPersonIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get3PersonPersonIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .person(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3PersonPersonIdChangesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/person/{person_id}/changes', toValue(params), keyArgs] as const
}

export function get3PersonPersonIdChangesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['changes']['get']>[0],
) {
  return {
    queryKey: computed(() => get3PersonPersonIdChangesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .person(toValue(params))
        .changes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['changes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['changes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3PersonPersonIdChangesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3PersonPersonIdChangesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .person(toValue(params))
          .changes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3PersonPersonIdCombinedCreditsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/person/{person_id}/combined_credits', toValue(params), keyArgs] as const
}

export function get3PersonPersonIdCombinedCreditsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>[0],
) {
  return {
    queryKey: computed(() => get3PersonPersonIdCombinedCreditsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .person(toValue(params))
        .combined_credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3PersonPersonIdCombinedCreditsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3PersonPersonIdCombinedCreditsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .person(toValue(params))
          .combined_credits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3PersonPersonIdExternalIdsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
) {
  return ['3', '/3/person/{person_id}/external_ids', toValue(params)] as const
}

export function get3PersonPersonIdExternalIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['external_ids']['get']>[0],
) {
  return {
    queryKey: computed(() => get3PersonPersonIdExternalIdsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .person(toValue(params))
        .external_ids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['external_ids']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['external_ids']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3PersonPersonIdExternalIdsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3PersonPersonIdExternalIdsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .person(toValue(params))
          .external_ids.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3PersonPersonIdImagesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
) {
  return ['3', '/3/person/{person_id}/images', toValue(params)] as const
}

export function get3PersonPersonIdImagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['images']['get']>[0],
) {
  return {
    queryKey: computed(() => get3PersonPersonIdImagesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .person(toValue(params))
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['images']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['images']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3PersonPersonIdImagesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3PersonPersonIdImagesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .person(toValue(params))
          .images.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3PersonLatestQueryKey() {
  return ['3', '/3/person/latest'] as const
}

export function get3PersonLatestQueryOptions(
  options?: Parameters<(typeof client)['3']['person']['latest']['get']>[0],
) {
  return {
    queryKey: get3PersonLatestQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].person.latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['person']['latest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['person']['latest']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3PersonLatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['person']['latest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3PersonLatestQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].person.latest.get({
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

export function get3PersonPersonIdMovieCreditsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/person/{person_id}/movie_credits', toValue(params), keyArgs] as const
}

export function get3PersonPersonIdMovieCreditsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>[0],
) {
  return {
    queryKey: computed(() => get3PersonPersonIdMovieCreditsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .person(toValue(params))
        .movie_credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3PersonPersonIdMovieCreditsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3PersonPersonIdMovieCreditsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .person(toValue(params))
          .movie_credits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3PersonPersonIdTvCreditsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/person/{person_id}/tv_credits', toValue(params), keyArgs] as const
}

export function get3PersonPersonIdTvCreditsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>[0],
) {
  return {
    queryKey: computed(() => get3PersonPersonIdTvCreditsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .person(toValue(params))
        .tv_credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3PersonPersonIdTvCreditsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3PersonPersonIdTvCreditsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .person(toValue(params))
          .tv_credits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3PersonPersonIdTaggedImagesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/person/{person_id}/tagged_images', toValue(params), keyArgs] as const
}

export function get3PersonPersonIdTaggedImagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>[0],
) {
  return {
    queryKey: computed(() => get3PersonPersonIdTaggedImagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .person(toValue(params))
        .tagged_images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3PersonPersonIdTaggedImagesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3PersonPersonIdTaggedImagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .person(toValue(params))
          .tagged_images.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3PersonPersonIdTranslationsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
) {
  return ['3', '/3/person/{person_id}/translations', toValue(params)] as const
}

export function get3PersonPersonIdTranslationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['translations']['get']>[0],
) {
  return {
    queryKey: computed(() => get3PersonPersonIdTranslationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .person(toValue(params))
        .translations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['person']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['translations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['translations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3PersonPersonIdTranslationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3PersonPersonIdTranslationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .person(toValue(params))
          .translations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3ReviewReviewIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['review']>[0]>,
) {
  return ['3', '/3/review/{review_id}', toValue(params)] as const
}

export function get3ReviewReviewIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['review']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['review']>['get']>[0],
) {
  return {
    queryKey: computed(() => get3ReviewReviewIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .review(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['review']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['review']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['review']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3ReviewReviewIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['review']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get3ReviewReviewIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .review(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3SearchCollectionQueryKey(
  options: Parameters<(typeof client)['3']['search']['collection']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/search/collection', keyArgs] as const
}

export function get3SearchCollectionQueryOptions(
  options: Parameters<(typeof client)['3']['search']['collection']['get']>[0],
) {
  return {
    queryKey: get3SearchCollectionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].search.collection.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['search']['collection']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['search']['collection']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3SearchCollectionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['3']['search']['collection']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3SearchCollectionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].search.collection.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3SearchCompanyQueryKey(
  options: Parameters<(typeof client)['3']['search']['company']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/search/company', keyArgs] as const
}

export function get3SearchCompanyQueryOptions(
  options: Parameters<(typeof client)['3']['search']['company']['get']>[0],
) {
  return {
    queryKey: get3SearchCompanyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].search.company.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['search']['company']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['search']['company']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3SearchCompanyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['3']['search']['company']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3SearchCompanyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].search.company.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3SearchKeywordQueryKey(
  options: Parameters<(typeof client)['3']['search']['keyword']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/search/keyword', keyArgs] as const
}

export function get3SearchKeywordQueryOptions(
  options: Parameters<(typeof client)['3']['search']['keyword']['get']>[0],
) {
  return {
    queryKey: get3SearchKeywordQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].search.keyword.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['search']['keyword']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['search']['keyword']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3SearchKeywordQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['3']['search']['keyword']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3SearchKeywordQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].search.keyword.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3SearchMovieQueryKey(
  options: Parameters<(typeof client)['3']['search']['movie']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/search/movie', keyArgs] as const
}

export function get3SearchMovieQueryOptions(
  options: Parameters<(typeof client)['3']['search']['movie']['get']>[0],
) {
  return {
    queryKey: get3SearchMovieQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].search.movie.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['search']['movie']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['search']['movie']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3SearchMovieQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['3']['search']['movie']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3SearchMovieQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].search.movie.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3SearchMultiQueryKey(
  options: Parameters<(typeof client)['3']['search']['multi']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/search/multi', keyArgs] as const
}

export function get3SearchMultiQueryOptions(
  options: Parameters<(typeof client)['3']['search']['multi']['get']>[0],
) {
  return {
    queryKey: get3SearchMultiQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].search.multi.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['search']['multi']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['search']['multi']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3SearchMultiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['3']['search']['multi']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3SearchMultiQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].search.multi.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3SearchPersonQueryKey(
  options: Parameters<(typeof client)['3']['search']['person']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/search/person', keyArgs] as const
}

export function get3SearchPersonQueryOptions(
  options: Parameters<(typeof client)['3']['search']['person']['get']>[0],
) {
  return {
    queryKey: get3SearchPersonQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].search.person.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['search']['person']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['search']['person']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3SearchPersonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['3']['search']['person']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3SearchPersonQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].search.person.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3SearchTvQueryKey(
  options: Parameters<(typeof client)['3']['search']['tv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/search/tv', keyArgs] as const
}

export function get3SearchTvQueryOptions(
  options: Parameters<(typeof client)['3']['search']['tv']['get']>[0],
) {
  return {
    queryKey: get3SearchTvQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].search.tv.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['search']['tv']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['search']['tv']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3SearchTvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['3']['search']['tv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3SearchTvQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].search.tv.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TrendingAllTimeWindowQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['trending']['all']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['trending']['all']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/trending/all/{time_window}', toValue(params), keyArgs] as const
}

export function get3TrendingAllTimeWindowQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['trending']['all']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['trending']['all']>['get']>[0],
) {
  return {
    queryKey: computed(() => get3TrendingAllTimeWindowQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].trending
        .all(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['trending']['all']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['all']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['all']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TrendingAllTimeWindowQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3TrendingAllTimeWindowQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].trending
          .all(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TrendingMovieTimeWindowQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['trending']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['trending']['movie']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/trending/movie/{time_window}', toValue(params), keyArgs] as const
}

export function get3TrendingMovieTimeWindowQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['trending']['movie']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['trending']['movie']>['get']>[0],
) {
  return {
    queryKey: computed(() => get3TrendingMovieTimeWindowQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].trending
        .movie(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['trending']['movie']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['movie']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['movie']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TrendingMovieTimeWindowQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3TrendingMovieTimeWindowQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].trending
          .movie(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TrendingPersonTimeWindowQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['trending']['person']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['trending']['person']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/trending/person/{time_window}', toValue(params), keyArgs] as const
}

export function get3TrendingPersonTimeWindowQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['trending']['person']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['trending']['person']>['get']>[0],
) {
  return {
    queryKey: computed(() => get3TrendingPersonTimeWindowQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].trending
        .person(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['trending']['person']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['person']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['person']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TrendingPersonTimeWindowQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3TrendingPersonTimeWindowQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].trending
          .person(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TrendingTvTimeWindowQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['trending']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['trending']['tv']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/trending/tv/{time_window}', toValue(params), keyArgs] as const
}

export function get3TrendingTvTimeWindowQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['trending']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['trending']['tv']>['get']>[0],
) {
  return {
    queryKey: computed(() => get3TrendingTvTimeWindowQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].trending
        .tv(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['trending']['tv']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['tv']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['tv']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TrendingTvTimeWindowQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3TrendingTvTimeWindowQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].trending
          .tv(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function get3TvAiringTodayQueryOptions(
  options?: Parameters<(typeof client)['3']['tv']['airing_today']['get']>[0],
) {
  return {
    queryKey: get3TvAiringTodayQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].tv.airing_today.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['tv']['airing_today']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['tv']['airing_today']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvAiringTodayQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['tv']['airing_today']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3TvAiringTodayQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].tv.airing_today.get({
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

export function get3TvOnTheAirQueryKey(
  options?: Parameters<(typeof client)['3']['tv']['on_the_air']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/on_the_air', keyArgs] as const
}

export function get3TvOnTheAirQueryOptions(
  options?: Parameters<(typeof client)['3']['tv']['on_the_air']['get']>[0],
) {
  return {
    queryKey: get3TvOnTheAirQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].tv.on_the_air.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['tv']['on_the_air']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['tv']['on_the_air']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvOnTheAirQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['tv']['on_the_air']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3TvOnTheAirQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].tv.on_the_air.get({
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

export function get3TvPopularQueryKey(
  options?: Parameters<(typeof client)['3']['tv']['popular']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/popular', keyArgs] as const
}

export function get3TvPopularQueryOptions(
  options?: Parameters<(typeof client)['3']['tv']['popular']['get']>[0],
) {
  return {
    queryKey: get3TvPopularQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].tv.popular.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['tv']['popular']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['tv']['popular']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvPopularQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['tv']['popular']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3TvPopularQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].tv.popular.get({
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

export function get3TvTopRatedQueryKey(
  options?: Parameters<(typeof client)['3']['tv']['top_rated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/top_rated', keyArgs] as const
}

export function get3TvTopRatedQueryOptions(
  options?: Parameters<(typeof client)['3']['tv']['top_rated']['get']>[0],
) {
  return {
    queryKey: get3TvTopRatedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].tv.top_rated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['tv']['top_rated']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['tv']['top_rated']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvTopRatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['tv']['top_rated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3TvTopRatedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].tv.top_rated.get({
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

export function get3TvSeriesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}', toValue(params), keyArgs] as const
}

export function get3TvSeriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['get']>[0],
) {
  return {
    queryKey: computed(() => get3TvSeriesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get3TvSeriesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdAccountStatesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/account_states', toValue(params), keyArgs] as const
}

export function get3TvSeriesIdAccountStatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>[0],
) {
  return {
    queryKey: computed(() => get3TvSeriesIdAccountStatesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .account_states.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdAccountStatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3TvSeriesIdAccountStatesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .account_states.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdAggregateCreditsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/aggregate_credits', toValue(params), keyArgs] as const
}

export function get3TvSeriesIdAggregateCreditsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>[0],
) {
  return {
    queryKey: computed(() => get3TvSeriesIdAggregateCreditsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .aggregate_credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdAggregateCreditsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3TvSeriesIdAggregateCreditsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .aggregate_credits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdAlternativeTitlesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
) {
  return ['3', '/3/tv/{series_id}/alternative_titles', toValue(params)] as const
}

export function get3TvSeriesIdAlternativeTitlesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['alternative_titles']['get']>[0],
) {
  return {
    queryKey: computed(() => get3TvSeriesIdAlternativeTitlesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .alternative_titles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['tv']>['alternative_titles']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['tv']>['alternative_titles']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdAlternativeTitlesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3TvSeriesIdAlternativeTitlesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .alternative_titles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdChangesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/changes', toValue(params), keyArgs] as const
}

export function get3TvSeriesIdChangesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['changes']['get']>[0],
) {
  return {
    queryKey: computed(() => get3TvSeriesIdChangesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .changes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['changes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['changes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdChangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get3TvSeriesIdChangesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .changes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdContentRatingsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
) {
  return ['3', '/3/tv/{series_id}/content_ratings', toValue(params)] as const
}

export function get3TvSeriesIdContentRatingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['content_ratings']['get']>[0],
) {
  return {
    queryKey: computed(() => get3TvSeriesIdContentRatingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .content_ratings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['content_ratings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['content_ratings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdContentRatingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3TvSeriesIdContentRatingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .content_ratings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdCreditsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['credits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/credits', toValue(params), keyArgs] as const
}

export function get3TvSeriesIdCreditsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['credits']['get']>[0],
) {
  return {
    queryKey: computed(() => get3TvSeriesIdCreditsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['credits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['credits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdCreditsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['credits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get3TvSeriesIdCreditsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .credits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdEpisodeGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
) {
  return ['3', '/3/tv/{series_id}/episode_groups', toValue(params)] as const
}

export function get3TvSeriesIdEpisodeGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['episode_groups']['get']>[0],
) {
  return {
    queryKey: computed(() => get3TvSeriesIdEpisodeGroupsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .episode_groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['episode_groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['episode_groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdEpisodeGroupsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3TvSeriesIdEpisodeGroupsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .episode_groups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdExternalIdsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
) {
  return ['3', '/3/tv/{series_id}/external_ids', toValue(params)] as const
}

export function get3TvSeriesIdExternalIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['external_ids']['get']>[0],
) {
  return {
    queryKey: computed(() => get3TvSeriesIdExternalIdsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .external_ids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['external_ids']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['external_ids']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdExternalIdsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3TvSeriesIdExternalIdsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .external_ids.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdImagesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['images']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/images', toValue(params), keyArgs] as const
}

export function get3TvSeriesIdImagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['images']['get']>[0],
) {
  return {
    queryKey: computed(() => get3TvSeriesIdImagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['images']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['images']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdImagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get3TvSeriesIdImagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .images.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdKeywordsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
) {
  return ['3', '/3/tv/{series_id}/keywords', toValue(params)] as const
}

export function get3TvSeriesIdKeywordsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['keywords']['get']>[0],
) {
  return {
    queryKey: computed(() => get3TvSeriesIdKeywordsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .keywords.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['keywords']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['keywords']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdKeywordsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3TvSeriesIdKeywordsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .keywords.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvLatestQueryKey() {
  return ['3', '/3/tv/latest'] as const
}

export function get3TvLatestQueryOptions(
  options?: Parameters<(typeof client)['3']['tv']['latest']['get']>[0],
) {
  return {
    queryKey: get3TvLatestQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].tv.latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['tv']['latest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['tv']['latest']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvLatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['tv']['latest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3TvLatestQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].tv.latest.get({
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

export function get3TvSeriesIdListsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/lists', toValue(params), keyArgs] as const
}

export function get3TvSeriesIdListsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['lists']['get']>[0],
) {
  return {
    queryKey: computed(() => get3TvSeriesIdListsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['lists']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['lists']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdListsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get3TvSeriesIdListsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .lists.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdRecommendationsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/recommendations', toValue(params), keyArgs] as const
}

export function get3TvSeriesIdRecommendationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>[0],
) {
  return {
    queryKey: computed(() => get3TvSeriesIdRecommendationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .recommendations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdRecommendationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3TvSeriesIdRecommendationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .recommendations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdReviewsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/reviews', toValue(params), keyArgs] as const
}

export function get3TvSeriesIdReviewsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>[0],
) {
  return {
    queryKey: computed(() => get3TvSeriesIdReviewsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .reviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdReviewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get3TvSeriesIdReviewsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .reviews.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdScreenedTheatricallyQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
) {
  return ['3', '/3/tv/{series_id}/screened_theatrically', toValue(params)] as const
}

export function get3TvSeriesIdScreenedTheatricallyQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['screened_theatrically']['get']>[0],
) {
  return {
    queryKey: computed(() => get3TvSeriesIdScreenedTheatricallyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .screened_theatrically.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['tv']>['screened_theatrically']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['tv']>['screened_theatrically']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdScreenedTheatricallyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3TvSeriesIdScreenedTheatricallyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .screened_theatrically.get({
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

export function get3TvSeriesIdSimilarQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/similar', toValue(params), keyArgs] as const
}

export function get3TvSeriesIdSimilarQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['similar']['get']>[0],
) {
  return {
    queryKey: computed(() => get3TvSeriesIdSimilarQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['similar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['similar']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdSimilarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get3TvSeriesIdSimilarQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .similar.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdTranslationsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
) {
  return ['3', '/3/tv/{series_id}/translations', toValue(params)] as const
}

export function get3TvSeriesIdTranslationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['translations']['get']>[0],
) {
  return {
    queryKey: computed(() => get3TvSeriesIdTranslationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .translations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['translations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['translations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdTranslationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3TvSeriesIdTranslationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .translations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdVideosQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/videos', toValue(params), keyArgs] as const
}

export function get3TvSeriesIdVideosQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['videos']['get']>[0],
) {
  return {
    queryKey: computed(() => get3TvSeriesIdVideosQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['videos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['videos']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdVideosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['videos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get3TvSeriesIdVideosQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .videos.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdWatchProvidersQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
) {
  return ['3', '/3/tv/{series_id}/watch/providers', toValue(params)] as const
}

export function get3TvSeriesIdWatchProvidersQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['watch']['providers']['get']>[0],
) {
  return {
    queryKey: computed(() => get3TvSeriesIdWatchProvidersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .watch.providers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['tv']>['watch']['providers']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['tv']>['watch']['providers']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdWatchProvidersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3TvSeriesIdWatchProvidersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .watch.providers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>) {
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
      const { data, error } = await client['3'].tv(toValue(params)).rating.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>) {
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
      const { data, error } = await client['3'].tv(toValue(params)).rating.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['get']>[0],
) {
  return {
    queryKey: computed(() => get3TvSeriesIdSeasonSeasonNumberQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .season(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get3TvSeriesIdSeasonSeasonNumberQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .season(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberAccountStatesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['account_states']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/account_states',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberAccountStatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['account_states']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get3TvSeriesIdSeasonSeasonNumberAccountStatesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .season(toValue(params2))
        .account_states.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['3']['tv']>['season']
                >['account_states']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['3']['tv']>['season']
                >['account_states']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberAccountStatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get3TvSeriesIdSeasonSeasonNumberAccountStatesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .season(toValue(params2))
          .account_states.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberAggregateCreditsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['aggregate_credits']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/aggregate_credits',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberAggregateCreditsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['aggregate_credits']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get3TvSeriesIdSeasonSeasonNumberAggregateCreditsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .season(toValue(params2))
        .aggregate_credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberAggregateCreditsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get3TvSeriesIdSeasonSeasonNumberAggregateCreditsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .season(toValue(params2))
          .aggregate_credits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeasonSeasonIdChangesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']['season']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/season/{season_id}/changes', toValue(params), keyArgs] as const
}

export function get3TvSeasonSeasonIdChangesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']['season']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>[0],
) {
  return {
    queryKey: computed(() => get3TvSeasonSeasonIdChangesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].tv
        .season(toValue(params))
        .changes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']['season']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeasonSeasonIdChangesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3TvSeasonSeasonIdChangesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].tv
          .season(toValue(params))
          .changes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberCreditsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['credits']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/credits',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberCreditsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['credits']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get3TvSeriesIdSeasonSeasonNumberCreditsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .season(toValue(params2))
        .credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['credits']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberCreditsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get3TvSeriesIdSeasonSeasonNumberCreditsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .season(toValue(params2))
          .credits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberExternalIdsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
) {
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/external_ids',
    toValue(params),
    toValue(params2),
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberExternalIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['external_ids']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get3TvSeriesIdSeasonSeasonNumberExternalIdsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .season(toValue(params2))
        .external_ids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['external_ids']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberExternalIdsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get3TvSeriesIdSeasonSeasonNumberExternalIdsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .season(toValue(params2))
          .external_ids.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberImagesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['images']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/images',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberImagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['images']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get3TvSeriesIdSeasonSeasonNumberImagesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .season(toValue(params2))
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['images']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberImagesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get3TvSeriesIdSeasonSeasonNumberImagesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .season(toValue(params2))
          .images.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberTranslationsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
) {
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/translations',
    toValue(params),
    toValue(params2),
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberTranslationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['translations']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get3TvSeriesIdSeasonSeasonNumberTranslationsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .season(toValue(params2))
        .translations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['translations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberTranslationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get3TvSeriesIdSeasonSeasonNumberTranslationsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .season(toValue(params2))
          .translations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberVideosQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['videos']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/videos',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberVideosQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['videos']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get3TvSeriesIdSeasonSeasonNumberVideosQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .season(toValue(params2))
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['videos']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberVideosQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get3TvSeriesIdSeasonSeasonNumberVideosQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .season(toValue(params2))
          .videos.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberWatchProvidersQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['watch']['providers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/watch/providers',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberWatchProvidersQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['watch']['providers']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get3TvSeriesIdSeasonSeasonNumberWatchProvidersQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .season(toValue(params2))
        .watch.providers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberWatchProvidersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get3TvSeriesIdSeasonSeasonNumberWatchProvidersQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .season(toValue(params2))
          .watch.providers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .season(toValue(params2))
        .episode(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .season(toValue(params2))
          .episode(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStatesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
    >['account_states']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStatesQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .season(toValue(params2))
        .episode(toValue(params3))
        .account_states.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStatesQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStatesQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .season(toValue(params2))
          .episode(toValue(params3))
          .account_states.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvEpisodeEpisodeIdChangesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']['episode']>[0]>,
) {
  return ['3', '/3/tv/episode/{episode_id}/changes', toValue(params)] as const
}

export function get3TvEpisodeEpisodeIdChangesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']['episode']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']['episode']>['changes']['get']>[0],
) {
  return {
    queryKey: computed(() => get3TvEpisodeEpisodeIdChangesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].tv
        .episode(toValue(params))
        .changes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']['episode']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['tv']['episode']>['changes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['3']['tv']['episode']>['changes']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvEpisodeEpisodeIdChangesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3TvEpisodeEpisodeIdChangesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].tv
          .episode(toValue(params))
          .changes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCreditsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCreditsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
    >['credits']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCreditsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .season(toValue(params2))
        .episode(toValue(params3))
        .credits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCreditsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCreditsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .season(toValue(params2))
          .episode(toValue(params3))
          .credits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIdsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
) {
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/external_ids',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
    >['external_ids']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIdsQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .season(toValue(params2))
        .episode(toValue(params3))
        .external_ids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIdsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIdsQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .season(toValue(params2))
          .episode(toValue(params3))
          .external_ids.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImagesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
    >['images']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImagesQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .season(toValue(params2))
        .episode(toValue(params3))
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImagesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImagesQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .season(toValue(params2))
          .episode(toValue(params3))
          .images.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslationsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
) {
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/translations',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
    >['translations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslationsQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .season(toValue(params2))
        .episode(toValue(params3))
        .translations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslationsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslationsQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .season(toValue(params2))
          .episode(toValue(params3))
          .translations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideosQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideosQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
    >['videos']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideosQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3']
        .tv(toValue(params))
        .season(toValue(params2))
        .episode(toValue(params3))
        .videos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideosQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideosQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3']
          .tv(toValue(params))
          .season(toValue(params2))
          .episode(toValue(params3))
          .videos.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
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
        .tv(toValue(params))
        .season(toValue(params2))
        .episode(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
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
        .tv(toValue(params))
        .season(toValue(params2))
        .episode(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']['episode_group']>[0]>,
) {
  return ['3', '/3/tv/episode_group/{tv_episode_group_id}', toValue(params)] as const
}

export function get3TvEpisodeGroupTvEpisodeGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']['episode_group']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['3']['tv']['episode_group']>['get']>[0],
) {
  return {
    queryKey: computed(() => get3TvEpisodeGroupTvEpisodeGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].tv
        .episode_group(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['3']['tv']['episode_group']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode_group']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode_group']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3TvEpisodeGroupTvEpisodeGroupIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get3TvEpisodeGroupTvEpisodeGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].tv
          .episode_group(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function get3WatchProvidersRegionsQueryOptions(
  options?: Parameters<(typeof client)['3']['watch']['providers']['regions']['get']>[0],
) {
  return {
    queryKey: get3WatchProvidersRegionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].watch.providers.regions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['watch']['providers']['regions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['watch']['providers']['regions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3WatchProvidersRegionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['watch']['providers']['regions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3WatchProvidersRegionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].watch.providers.regions.get({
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

export function get3WatchProvidersMovieQueryKey(
  options?: Parameters<(typeof client)['3']['watch']['providers']['movie']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/watch/providers/movie', keyArgs] as const
}

export function get3WatchProvidersMovieQueryOptions(
  options?: Parameters<(typeof client)['3']['watch']['providers']['movie']['get']>[0],
) {
  return {
    queryKey: get3WatchProvidersMovieQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].watch.providers.movie.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['watch']['providers']['movie']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['watch']['providers']['movie']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3WatchProvidersMovieQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['watch']['providers']['movie']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3WatchProvidersMovieQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].watch.providers.movie.get({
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

export function get3WatchProvidersTvQueryKey(
  options?: Parameters<(typeof client)['3']['watch']['providers']['tv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/watch/providers/tv', keyArgs] as const
}

export function get3WatchProvidersTvQueryOptions(
  options?: Parameters<(typeof client)['3']['watch']['providers']['tv']['get']>[0],
) {
  return {
    queryKey: get3WatchProvidersTvQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['3'].watch.providers.tv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['3']['watch']['providers']['tv']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['3']['watch']['providers']['tv']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get3WatchProvidersTvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['3']['watch']['providers']['tv']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get3WatchProvidersTvQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['3'].watch.providers.tv.get({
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
