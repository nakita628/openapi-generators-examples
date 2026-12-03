import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function get_3Key() {
  return ['3'] as const
}

export function getGet3AuthenticationKey() {
  return ['3', '/3/authentication'] as const
}

export function useGet3Authentication<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['authentication']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['authentication']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['authentication']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet3AuthenticationKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['authentication']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].authentication.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3Authentication<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['authentication']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['authentication']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['authentication']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet3AuthenticationKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['authentication']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].authentication.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3AccountAccountIdKey(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}', params, keyArgs] as const
}

export function useGet3AccountAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3AccountAccountIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].account(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3AccountAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3AccountAccountIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].account(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost3AccountAccountIdFavoriteKey() {
  return ['3', '/3/account/{account_id}/favorite', 'POST'] as const
}

export function usePost3AccountAccountIdFavorite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['3']['account']>['favorite']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['3']['account']>['favorite']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost3AccountAccountIdFavoriteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['3']['account']>['favorite']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['3']['account']>['favorite']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['3']['account']>['favorite']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['3']['account']>['favorite']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['3']
          .account(params)
          .favorite.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost3AccountAccountIdWatchlistKey() {
  return ['3', '/3/account/{account_id}/watchlist', 'POST'] as const
}

export function usePost3AccountAccountIdWatchlist<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['3']['account']>['watchlist']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['3']['account']>['watchlist']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost3AccountAccountIdWatchlistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['3']['account']>['watchlist']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['3']['account']>['watchlist']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['3']['account']>['watchlist']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['3']['account']>['watchlist']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['3']
          .account(params)
          .watchlist.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet3AccountAccountIdFavoriteMoviesKey(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}/favorite/movies', params, keyArgs] as const
}

export function useGet3AccountAccountIdFavoriteMovies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3AccountAccountIdFavoriteMoviesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].account(params).favorite.movies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3AccountAccountIdFavoriteMovies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3AccountAccountIdFavoriteMoviesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['movies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].account(params).favorite.movies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3AccountAccountIdFavoriteTvKey(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}/favorite/tv', params, keyArgs] as const
}

export function useGet3AccountAccountIdFavoriteTv<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3AccountAccountIdFavoriteTvKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].account(params).favorite.tv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3AccountAccountIdFavoriteTv<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3AccountAccountIdFavoriteTvKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['favorite']['tv']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].account(params).favorite.tv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3AccountAccountIdListsKey(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}/lists', params, keyArgs] as const
}

export function useGet3AccountAccountIdLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3AccountAccountIdListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].account(params).lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3AccountAccountIdLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3AccountAccountIdListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].account(params).lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3AccountAccountIdRatedMoviesKey(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}/rated/movies', params, keyArgs] as const
}

export function useGet3AccountAccountIdRatedMovies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3AccountAccountIdRatedMoviesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].account(params).rated.movies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3AccountAccountIdRatedMovies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3AccountAccountIdRatedMoviesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['movies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].account(params).rated.movies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3AccountAccountIdRatedTvKey(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}/rated/tv', params, keyArgs] as const
}

export function useGet3AccountAccountIdRatedTv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3AccountAccountIdRatedTvKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].account(params).rated.tv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3AccountAccountIdRatedTv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3AccountAccountIdRatedTvKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].account(params).rated.tv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3AccountAccountIdRatedTvEpisodesKey(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}/rated/tv/episodes', params, keyArgs] as const
}

export function useGet3AccountAccountIdRatedTvEpisodes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3AccountAccountIdRatedTvEpisodesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .account(params)
          .rated.tv.episodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3AccountAccountIdRatedTvEpisodes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3AccountAccountIdRatedTvEpisodesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['account']>['rated']['tv']['episodes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .account(params)
          .rated.tv.episodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3AccountAccountIdWatchlistMoviesKey(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}/watchlist/movies', params, keyArgs] as const
}

export function useGet3AccountAccountIdWatchlistMovies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3AccountAccountIdWatchlistMoviesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .account(params)
          .watchlist.movies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3AccountAccountIdWatchlistMovies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3AccountAccountIdWatchlistMoviesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['movies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .account(params)
          .watchlist.movies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3AccountAccountIdWatchlistTvKey(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/account/{account_id}/watchlist/tv', params, keyArgs] as const
}

export function useGet3AccountAccountIdWatchlistTv<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3AccountAccountIdWatchlistTvKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].account(params).watchlist.tv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3AccountAccountIdWatchlistTv<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['account']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3AccountAccountIdWatchlistTvKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['account']>['watchlist']['tv']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].account(params).watchlist.tv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3AuthenticationGuestSessionNewKey() {
  return ['3', '/3/authentication/guest_session/new'] as const
}

export function useGet3AuthenticationGuestSessionNew<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['3']['authentication']['guest_session']['new']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['authentication']['guest_session']['new']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['authentication']['guest_session']['new']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3AuthenticationGuestSessionNewKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['authentication']['guest_session']['new']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['3'].authentication.guest_session.new.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3AuthenticationGuestSessionNew<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['3']['authentication']['guest_session']['new']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['authentication']['guest_session']['new']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['authentication']['guest_session']['new']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3AuthenticationGuestSessionNewKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['authentication']['guest_session']['new']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['3'].authentication.guest_session.new.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3AuthenticationTokenNewKey() {
  return ['3', '/3/authentication/token/new'] as const
}

export function useGet3AuthenticationTokenNew<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['authentication']['token']['new']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['authentication']['token']['new']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['authentication']['token']['new']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3AuthenticationTokenNewKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['authentication']['token']['new']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].authentication.token.new.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3AuthenticationTokenNew<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['authentication']['token']['new']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['authentication']['token']['new']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['authentication']['token']['new']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3AuthenticationTokenNewKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['authentication']['token']['new']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].authentication.token.new.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost3AuthenticationSessionNewKey() {
  return ['3', '/3/authentication/session/new', 'POST'] as const
}

export function usePost3AuthenticationSessionNew<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['authentication']['session']['new']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['authentication']['session']['new']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['3']['authentication']['session']['new']['post']>[0]
      options?: Parameters<(typeof client)['3']['authentication']['session']['new']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost3AuthenticationSessionNewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['authentication']['session']['new']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['3']['authentication']['session']['new']['post']>[0]
        options?: Parameters<(typeof client)['3']['authentication']['session']['new']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['3']['authentication']['session']['new']['post']>[0]
            options?: Parameters<
              (typeof client)['3']['authentication']['session']['new']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['3'].authentication.session.new.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost3AuthenticationSessionConvert4Key() {
  return ['3', '/3/authentication/session/convert/4', 'POST'] as const
}

export function usePost3AuthenticationSessionConvert4<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['3']['authentication']['session']['convert']['4']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['3']['authentication']['session']['convert']['4']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['3']['authentication']['session']['convert']['4']['post']>[0]
      options?: Parameters<
        (typeof client)['3']['authentication']['session']['convert']['4']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost3AuthenticationSessionConvert4Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['3']['authentication']['session']['convert']['4']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['3']['authentication']['session']['convert']['4']['post']
        >[0]
        options?: Parameters<
          (typeof client)['3']['authentication']['session']['convert']['4']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['3']['authentication']['session']['convert']['4']['post']
            >[0]
            options?: Parameters<
              (typeof client)['3']['authentication']['session']['convert']['4']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['3'].authentication.session.convert['4'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost3AuthenticationTokenValidateWithLoginKey() {
  return ['3', '/3/authentication/token/validate_with_login', 'POST'] as const
}

export function usePost3AuthenticationTokenValidateWithLogin<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['3']['authentication']['token']['validate_with_login']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['3']['authentication']['token']['validate_with_login']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['3']['authentication']['token']['validate_with_login']['post']
      >[0]
      options?: Parameters<
        (typeof client)['3']['authentication']['token']['validate_with_login']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost3AuthenticationTokenValidateWithLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['3']['authentication']['token']['validate_with_login']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['3']['authentication']['token']['validate_with_login']['post']
        >[0]
        options?: Parameters<
          (typeof client)['3']['authentication']['token']['validate_with_login']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['3']['authentication']['token']['validate_with_login']['post']
            >[0]
            options?: Parameters<
              (typeof client)['3']['authentication']['token']['validate_with_login']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['3'].authentication.token.validate_with_login.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete3AuthenticationSessionKey() {
  return ['3', '/3/authentication/session', 'DELETE'] as const
}

export function useDelete3AuthenticationSession<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['authentication']['session']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['authentication']['session']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['3']['authentication']['session']['delete']>[0]
      options?: Parameters<(typeof client)['3']['authentication']['session']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete3AuthenticationSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['authentication']['session']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['3']['authentication']['session']['delete']>[0]
        options?: Parameters<(typeof client)['3']['authentication']['session']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['3']['authentication']['session']['delete']>[0]
            options?: Parameters<(typeof client)['3']['authentication']['session']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['3'].authentication.session.delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet3CertificationMovieListKey() {
  return ['3', '/3/certification/movie/list'] as const
}

export function useGet3CertificationMovieList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['certification']['movie']['list']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['certification']['movie']['list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['certification']['movie']['list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3CertificationMovieListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['certification']['movie']['list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].certification.movie.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3CertificationMovieList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['certification']['movie']['list']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['certification']['movie']['list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['certification']['movie']['list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3CertificationMovieListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['certification']['movie']['list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].certification.movie.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3CertificationTvListKey() {
  return ['3', '/3/certification/tv/list'] as const
}

export function useGet3CertificationTvList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['certification']['tv']['list']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['certification']['tv']['list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['certification']['tv']['list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3CertificationTvListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['certification']['tv']['list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].certification.tv.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3CertificationTvList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['certification']['tv']['list']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['certification']['tv']['list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['certification']['tv']['list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3CertificationTvListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['certification']['tv']['list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].certification.tv.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3MovieChangesKey(
  options?: Parameters<(typeof client)['3']['movie']['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/changes', keyArgs] as const
}

export function useGet3MovieChanges<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['changes']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['movie']['changes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['movie']['changes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieChangesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['movie']['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie.changes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3MovieChanges<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['changes']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['movie']['changes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['movie']['changes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieChangesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['movie']['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie.changes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3PersonChangesKey(
  options?: Parameters<(typeof client)['3']['person']['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/person/changes', keyArgs] as const
}

export function useGet3PersonChanges<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['person']['changes']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['person']['changes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['person']['changes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3PersonChangesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['person']['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].person.changes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3PersonChanges<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['person']['changes']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['person']['changes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['person']['changes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3PersonChangesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['person']['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].person.changes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvChangesKey(
  options?: Parameters<(typeof client)['3']['tv']['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/changes', keyArgs] as const
}

export function useGet3TvChanges<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['changes']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['tv']['changes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['tv']['changes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvChangesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['tv']['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv.changes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvChanges<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['changes']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['tv']['changes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['tv']['changes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvChangesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['tv']['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv.changes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3CollectionCollectionIdKey(
  params: Parameters<(typeof client)['3']['collection']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['collection']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/collection/{collection_id}', params, keyArgs] as const
}

export function useGet3CollectionCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['collection']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['collection']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3CollectionCollectionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].collection(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3CollectionCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['collection']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['collection']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3CollectionCollectionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].collection(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3CollectionCollectionIdImagesKey(
  params: Parameters<(typeof client)['3']['collection']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['collection']>['images']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/collection/{collection_id}/images', params, keyArgs] as const
}

export function useGet3CollectionCollectionIdImages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['collection']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['collection']>['images']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3CollectionCollectionIdImagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].collection(params).images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3CollectionCollectionIdImages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['collection']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['collection']>['images']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3CollectionCollectionIdImagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].collection(params).images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3CollectionCollectionIdTranslationsKey(
  params: Parameters<(typeof client)['3']['collection']>[0],
) {
  return ['3', '/3/collection/{collection_id}/translations', params] as const
}

export function useGet3CollectionCollectionIdTranslations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['collection']>['translations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['collection']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['translations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['collection']>['translations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3CollectionCollectionIdTranslationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['translations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].collection(params).translations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3CollectionCollectionIdTranslations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['collection']>['translations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['collection']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['translations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['collection']>['translations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3CollectionCollectionIdTranslationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['collection']>['translations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].collection(params).translations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3CompanyCompanyIdKey(params: Parameters<(typeof client)['3']['company']>[0]) {
  return ['3', '/3/company/{company_id}', params] as const
}

export function useGet3CompanyCompanyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['company']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['company']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3CompanyCompanyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].company(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3CompanyCompanyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['company']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['company']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3CompanyCompanyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].company(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3CompanyCompanyIdAlternativeNamesKey(
  params: Parameters<(typeof client)['3']['company']>[0],
) {
  return ['3', '/3/company/{company_id}/alternative_names', params] as const
}

export function useGet3CompanyCompanyIdAlternativeNames<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['company']>['alternative_names']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['company']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['company']>['alternative_names']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['company']>['alternative_names']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3CompanyCompanyIdAlternativeNamesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['company']>['alternative_names']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .company(params)
          .alternative_names.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3CompanyCompanyIdAlternativeNames<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['company']>['alternative_names']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['company']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['company']>['alternative_names']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['company']>['alternative_names']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3CompanyCompanyIdAlternativeNamesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['company']>['alternative_names']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .company(params)
          .alternative_names.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3CompanyCompanyIdImagesKey(
  params: Parameters<(typeof client)['3']['company']>[0],
) {
  return ['3', '/3/company/{company_id}/images', params] as const
}

export function useGet3CompanyCompanyIdImages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['company']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['company']>['images']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3CompanyCompanyIdImagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].company(params).images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3CompanyCompanyIdImages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['company']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['company']>['images']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3CompanyCompanyIdImagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['company']>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].company(params).images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3ConfigurationKey() {
  return ['3', '/3/configuration'] as const
}

export function useGet3Configuration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['configuration']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['configuration']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet3ConfigurationKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['configuration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3Configuration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['configuration']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['configuration']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet3ConfigurationKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['configuration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3ConfigurationCountriesKey(
  options?: Parameters<(typeof client)['3']['configuration']['countries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/configuration/countries', keyArgs] as const
}

export function useGet3ConfigurationCountries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['countries']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['configuration']['countries']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['configuration']['countries']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3ConfigurationCountriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['configuration']['countries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].configuration.countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3ConfigurationCountries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['countries']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['configuration']['countries']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['configuration']['countries']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3ConfigurationCountriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['configuration']['countries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].configuration.countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3ConfigurationJobsKey() {
  return ['3', '/3/configuration/jobs'] as const
}

export function useGet3ConfigurationJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['jobs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['configuration']['jobs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['configuration']['jobs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet3ConfigurationJobsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['configuration']['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].configuration.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3ConfigurationJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['jobs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['configuration']['jobs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['configuration']['jobs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet3ConfigurationJobsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['configuration']['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].configuration.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3ConfigurationLanguagesKey() {
  return ['3', '/3/configuration/languages'] as const
}

export function useGet3ConfigurationLanguages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['languages']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['configuration']['languages']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['configuration']['languages']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3ConfigurationLanguagesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['configuration']['languages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].configuration.languages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3ConfigurationLanguages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['languages']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['configuration']['languages']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['configuration']['languages']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3ConfigurationLanguagesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['configuration']['languages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].configuration.languages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3ConfigurationPrimaryTranslationsKey() {
  return ['3', '/3/configuration/primary_translations'] as const
}

export function useGet3ConfigurationPrimaryTranslations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['3']['configuration']['primary_translations']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['configuration']['primary_translations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['configuration']['primary_translations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3ConfigurationPrimaryTranslationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['configuration']['primary_translations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['3'].configuration.primary_translations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3ConfigurationPrimaryTranslations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['3']['configuration']['primary_translations']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['configuration']['primary_translations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['configuration']['primary_translations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3ConfigurationPrimaryTranslationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['configuration']['primary_translations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['3'].configuration.primary_translations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3ConfigurationTimezonesKey() {
  return ['3', '/3/configuration/timezones'] as const
}

export function useGet3ConfigurationTimezones<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['timezones']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['configuration']['timezones']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['configuration']['timezones']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3ConfigurationTimezonesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['configuration']['timezones']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].configuration.timezones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3ConfigurationTimezones<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['configuration']['timezones']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['configuration']['timezones']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['configuration']['timezones']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3ConfigurationTimezonesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['configuration']['timezones']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].configuration.timezones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3CreditCreditIdKey(
  params: Parameters<(typeof client)['3']['credit']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['credit']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/credit/{credit_id}', params, keyArgs] as const
}

export function useGet3CreditCreditId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['credit']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['credit']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['credit']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['credit']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3CreditCreditIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['credit']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].credit(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3CreditCreditId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['credit']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['credit']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['credit']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['credit']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3CreditCreditIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['credit']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].credit(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3DiscoverMovieKey(
  options?: Parameters<(typeof client)['3']['discover']['movie']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/discover/movie', keyArgs] as const
}

export function useGet3DiscoverMovie<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['discover']['movie']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['discover']['movie']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['discover']['movie']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3DiscoverMovieKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['discover']['movie']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].discover.movie.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3DiscoverMovie<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['discover']['movie']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['discover']['movie']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['discover']['movie']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3DiscoverMovieKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['discover']['movie']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].discover.movie.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3DiscoverTvKey(
  options?: Parameters<(typeof client)['3']['discover']['tv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/discover/tv', keyArgs] as const
}

export function useGet3DiscoverTv<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['discover']['tv']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['discover']['tv']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['discover']['tv']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3DiscoverTvKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['discover']['tv']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].discover.tv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3DiscoverTv<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['discover']['tv']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['discover']['tv']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['discover']['tv']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3DiscoverTvKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['discover']['tv']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].discover.tv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3FindExternalIdKey(
  params: Parameters<(typeof client)['3']['find']>[0],
  options: Parameters<ReturnType<(typeof client)['3']['find']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/find/{external_id}', params, keyArgs] as const
}

export function useGet3FindExternalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['find']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['find']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['find']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['3']['find']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3FindExternalIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['find']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].find(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3FindExternalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['find']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['find']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['find']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['3']['find']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3FindExternalIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['find']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].find(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3GenreMovieListKey(
  options?: Parameters<(typeof client)['3']['genre']['movie']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/genre/movie/list', keyArgs] as const
}

export function useGet3GenreMovieList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['genre']['movie']['list']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['genre']['movie']['list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['genre']['movie']['list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3GenreMovieListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['genre']['movie']['list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].genre.movie.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3GenreMovieList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['genre']['movie']['list']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['genre']['movie']['list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['genre']['movie']['list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3GenreMovieListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['genre']['movie']['list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].genre.movie.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3GenreTvListKey(
  options?: Parameters<(typeof client)['3']['genre']['tv']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/genre/tv/list', keyArgs] as const
}

export function useGet3GenreTvList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['genre']['tv']['list']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['genre']['tv']['list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['genre']['tv']['list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3GenreTvListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['genre']['tv']['list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].genre.tv.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3GenreTvList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['genre']['tv']['list']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['genre']['tv']['list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['genre']['tv']['list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3GenreTvListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['genre']['tv']['list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].genre.tv.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3GuestSessionGuestSessionIdRatedMoviesKey(
  params: Parameters<(typeof client)['3']['guest_session']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/guest_session/{guest_session_id}/rated/movies', params, keyArgs] as const
}

export function useGet3GuestSessionGuestSessionIdRatedMovies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['guest_session']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3GuestSessionGuestSessionIdRatedMoviesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .guest_session(params)
          .rated.movies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3GuestSessionGuestSessionIdRatedMovies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['guest_session']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3GuestSessionGuestSessionIdRatedMoviesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['movies']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .guest_session(params)
          .rated.movies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3GuestSessionGuestSessionIdRatedTvKey(
  params: Parameters<(typeof client)['3']['guest_session']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/guest_session/{guest_session_id}/rated/tv', params, keyArgs] as const
}

export function useGet3GuestSessionGuestSessionIdRatedTv<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['guest_session']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3GuestSessionGuestSessionIdRatedTvKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].guest_session(params).rated.tv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3GuestSessionGuestSessionIdRatedTv<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['guest_session']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3GuestSessionGuestSessionIdRatedTvKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].guest_session(params).rated.tv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3GuestSessionGuestSessionIdRatedTvEpisodesKey(
  params: Parameters<(typeof client)['3']['guest_session']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['episodes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/guest_session/{guest_session_id}/rated/tv/episodes', params, keyArgs] as const
}

export function useGet3GuestSessionGuestSessionIdRatedTvEpisodes<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['episodes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['episodes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3GuestSessionGuestSessionIdRatedTvEpisodesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['episodes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .guest_session(params)
          .rated.tv.episodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3GuestSessionGuestSessionIdRatedTvEpisodes<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['episodes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['episodes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3GuestSessionGuestSessionIdRatedTvEpisodesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['3']['guest_session']>['rated']['tv']['episodes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .guest_session(params)
          .rated.tv.episodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3KeywordKeywordIdKey(params: Parameters<(typeof client)['3']['keyword']>[0]) {
  return ['3', '/3/keyword/{keyword_id}', params] as const
}

export function useGet3KeywordKeywordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['keyword']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['keyword']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3KeywordKeywordIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].keyword(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3KeywordKeywordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['keyword']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['keyword']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3KeywordKeywordIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].keyword(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3KeywordKeywordIdMoviesKey(
  params: Parameters<(typeof client)['3']['keyword']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/keyword/{keyword_id}/movies', params, keyArgs] as const
}

export function useGet3KeywordKeywordIdMovies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['keyword']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3KeywordKeywordIdMoviesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].keyword(params).movies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3KeywordKeywordIdMovies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['keyword']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3KeywordKeywordIdMoviesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['keyword']>['movies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].keyword(params).movies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost3ListListIdAddItemKey() {
  return ['3', '/3/list/{list_id}/add_item', 'POST'] as const
}

export function usePost3ListListIdAddItem<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['add_item']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['list']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['add_item']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['3']['list']>['add_item']['post']>[0]
        options: Parameters<ReturnType<(typeof client)['3']['list']>['add_item']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost3ListListIdAddItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['add_item']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['3']['list']>['add_item']['post']>[0]
        options: Parameters<ReturnType<(typeof client)['3']['list']>['add_item']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['3']['list']>['add_item']['post']>[0]
            options: Parameters<ReturnType<(typeof client)['3']['list']>['add_item']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['3'].list(params).add_item.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet3ListListIdItemStatusKey(
  params: Parameters<(typeof client)['3']['list']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['list']>['item_status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/list/{list_id}/item_status', params, keyArgs] as const
}

export function useGet3ListListIdItemStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['item_status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['list']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['item_status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['list']>['item_status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3ListListIdItemStatusKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['item_status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].list(params).item_status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3ListListIdItemStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['item_status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['list']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['item_status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['list']>['item_status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3ListListIdItemStatusKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['item_status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].list(params).item_status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost3ListListIdClearKey() {
  return ['3', '/3/list/{list_id}/clear', 'POST'] as const
}

export function usePost3ListListIdClear<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['clear']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['list']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['clear']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['3']['list']>['clear']['post']>[0]
        options: Parameters<ReturnType<(typeof client)['3']['list']>['clear']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost3ListListIdClearKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['clear']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['3']['list']>['clear']['post']>[0]
        options: Parameters<ReturnType<(typeof client)['3']['list']>['clear']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['3']['list']>['clear']['post']>[0]
            options: Parameters<ReturnType<(typeof client)['3']['list']>['clear']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['3'].list(params).clear.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost3ListKey() {
  return ['3', '/3/list', 'POST'] as const
}

export function usePost3List<
  TError = Exclude<Awaited<ReturnType<(typeof client)['3']['list']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['3']['list']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['3']['list']['post']>[0]
      options: Parameters<(typeof client)['3']['list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost3ListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['3']['list']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['3']['list']['post']>[0]
        options: Parameters<(typeof client)['3']['list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['3']['list']['post']>[0]
            options: Parameters<(typeof client)['3']['list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['3'].list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet3ListListIdKey(
  params: Parameters<(typeof client)['3']['list']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['list']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/list/{list_id}', params, keyArgs] as const
}

export function useGet3ListListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['list']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['list']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3ListListIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].list(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3ListListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['list']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['list']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3ListListIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].list(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete3ListListIdKey() {
  return ['3', '/3/list/{list_id}', 'DELETE'] as const
}

export function useDelete3ListListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['list']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['3']['list']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client)['3']['list']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete3ListListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['3']['list']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client)['3']['list']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['3']['list']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client)['3']['list']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['3'].list(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost3ListListIdRemoveItemKey() {
  return ['3', '/3/list/{list_id}/remove_item', 'POST'] as const
}

export function usePost3ListListIdRemoveItem<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['remove_item']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['list']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['remove_item']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['3']['list']>['remove_item']['post']>[0]
        options: Parameters<ReturnType<(typeof client)['3']['list']>['remove_item']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost3ListListIdRemoveItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['list']>['remove_item']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['3']['list']>['remove_item']['post']>[0]
        options: Parameters<ReturnType<(typeof client)['3']['list']>['remove_item']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['3']['list']>['remove_item']['post']>[0]
            options: Parameters<ReturnType<(typeof client)['3']['list']>['remove_item']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['3']
          .list(params)
          .remove_item.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet3MovieNowPlayingKey(
  options?: Parameters<(typeof client)['3']['movie']['now_playing']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/now_playing', keyArgs] as const
}

export function useGet3MovieNowPlaying<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['now_playing']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['movie']['now_playing']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['movie']['now_playing']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieNowPlayingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['movie']['now_playing']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie.now_playing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3MovieNowPlaying<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['now_playing']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['movie']['now_playing']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['movie']['now_playing']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieNowPlayingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['movie']['now_playing']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie.now_playing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3MoviePopularKey(
  options?: Parameters<(typeof client)['3']['movie']['popular']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/popular', keyArgs] as const
}

export function useGet3MoviePopular<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['popular']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['movie']['popular']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['movie']['popular']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MoviePopularKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['movie']['popular']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie.popular.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3MoviePopular<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['popular']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['movie']['popular']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['movie']['popular']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MoviePopularKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['movie']['popular']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie.popular.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3MovieTopRatedKey(
  options?: Parameters<(typeof client)['3']['movie']['top_rated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/top_rated', keyArgs] as const
}

export function useGet3MovieTopRated<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['top_rated']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['movie']['top_rated']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['movie']['top_rated']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieTopRatedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['movie']['top_rated']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie.top_rated.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3MovieTopRated<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['top_rated']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['movie']['top_rated']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['movie']['top_rated']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieTopRatedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['movie']['top_rated']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie.top_rated.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3MovieUpcomingKey(
  options?: Parameters<(typeof client)['3']['movie']['upcoming']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/upcoming', keyArgs] as const
}

export function useGet3MovieUpcoming<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['upcoming']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['movie']['upcoming']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['movie']['upcoming']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieUpcomingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['movie']['upcoming']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie.upcoming.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3MovieUpcoming<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['upcoming']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['movie']['upcoming']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['movie']['upcoming']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieUpcomingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['movie']['upcoming']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie.upcoming.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3MovieMovieIdKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}', params, keyArgs] as const
}

export function useGet3MovieMovieId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3MovieMovieId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3MovieMovieIdAccountStatesKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/account_states', params, keyArgs] as const
}

export function useGet3MovieMovieIdAccountStates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdAccountStatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).account_states.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3MovieMovieIdAccountStates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdAccountStatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['account_states']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).account_states.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3MovieMovieIdAlternativeTitlesKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/alternative_titles', params, keyArgs] as const
}

export function useGet3MovieMovieIdAlternativeTitles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdAlternativeTitlesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .movie(params)
          .alternative_titles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3MovieMovieIdAlternativeTitles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdAlternativeTitlesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['alternative_titles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .movie(params)
          .alternative_titles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3MovieMovieIdChangesKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/changes', params, keyArgs] as const
}

export function useGet3MovieMovieIdChanges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['changes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['changes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdChangesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).changes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3MovieMovieIdChanges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['changes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['changes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdChangesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).changes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3MovieMovieIdCreditsKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['credits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/credits', params, keyArgs] as const
}

export function useGet3MovieMovieIdCredits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['credits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['credits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdCreditsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['credits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3MovieMovieIdCredits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['credits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['credits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdCreditsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['credits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3MovieMovieIdExternalIdsKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
) {
  return ['3', '/3/movie/{movie_id}/external_ids', params] as const
}

export function useGet3MovieMovieIdExternalIds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['external_ids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['external_ids']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['external_ids']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdExternalIdsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['external_ids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).external_ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3MovieMovieIdExternalIds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['external_ids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['external_ids']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['external_ids']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdExternalIdsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['external_ids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).external_ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3MovieMovieIdImagesKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['images']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/images', params, keyArgs] as const
}

export function useGet3MovieMovieIdImages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['images']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdImagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3MovieMovieIdImages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['images']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdImagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3MovieMovieIdKeywordsKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
) {
  return ['3', '/3/movie/{movie_id}/keywords', params] as const
}

export function useGet3MovieMovieIdKeywords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['keywords']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['keywords']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['keywords']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdKeywordsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['keywords']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).keywords.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3MovieMovieIdKeywords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['keywords']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['keywords']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['keywords']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdKeywordsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['keywords']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).keywords.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3MovieLatestKey() {
  return ['3', '/3/movie/latest'] as const
}

export function useGet3MovieLatest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['latest']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['movie']['latest']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['movie']['latest']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet3MovieLatestKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['movie']['latest']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie.latest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3MovieLatest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['movie']['latest']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['movie']['latest']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['movie']['latest']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet3MovieLatestKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['movie']['latest']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie.latest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3MovieMovieIdListsKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/lists', params, keyArgs] as const
}

export function useGet3MovieMovieIdLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3MovieMovieIdLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3MovieMovieIdRecommendationsKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/recommendations', params, keyArgs] as const
}

export function useGet3MovieMovieIdRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdRecommendationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).recommendations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3MovieMovieIdRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdRecommendationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['recommendations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).recommendations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3MovieMovieIdReleaseDatesKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
) {
  return ['3', '/3/movie/{movie_id}/release_dates', params] as const
}

export function useGet3MovieMovieIdReleaseDates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['release_dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['release_dates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['release_dates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdReleaseDatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['release_dates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).release_dates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3MovieMovieIdReleaseDates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['release_dates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['release_dates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['release_dates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdReleaseDatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['release_dates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).release_dates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3MovieMovieIdReviewsKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/reviews', params, keyArgs] as const
}

export function useGet3MovieMovieIdReviews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdReviewsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).reviews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3MovieMovieIdReviews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdReviewsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['reviews']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).reviews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3MovieMovieIdSimilarKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/similar', params, keyArgs] as const
}

export function useGet3MovieMovieIdSimilar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['similar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['similar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdSimilarKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['similar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).similar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3MovieMovieIdSimilar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['similar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['similar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdSimilarKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['similar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).similar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3MovieMovieIdTranslationsKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
) {
  return ['3', '/3/movie/{movie_id}/translations', params] as const
}

export function useGet3MovieMovieIdTranslations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['translations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['translations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['translations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdTranslationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['translations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).translations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3MovieMovieIdTranslations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['translations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['translations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['translations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdTranslationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['translations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).translations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3MovieMovieIdVideosKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['movie']>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/movie/{movie_id}/videos', params, keyArgs] as const
}

export function useGet3MovieMovieIdVideos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['videos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['videos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdVideosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['videos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3MovieMovieIdVideos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['videos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['videos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdVideosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['videos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3MovieMovieIdWatchProvidersKey(
  params: Parameters<(typeof client)['3']['movie']>[0],
) {
  return ['3', '/3/movie/{movie_id}/watch/providers', params] as const
}

export function useGet3MovieMovieIdWatchProviders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['movie']>['watch']['providers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['watch']['providers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['watch']['providers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdWatchProvidersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['watch']['providers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).watch.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3MovieMovieIdWatchProviders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['movie']>['watch']['providers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['watch']['providers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['movie']>['watch']['providers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3MovieMovieIdWatchProvidersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['watch']['providers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].movie(params).watch.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost3MovieMovieIdRatingKey() {
  return ['3', '/3/movie/{movie_id}/rating', 'POST'] as const
}

export function usePost3MovieMovieIdRating<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['rating']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['rating']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['3']['movie']>['rating']['post']>[0]
        options: Parameters<ReturnType<(typeof client)['3']['movie']>['rating']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost3MovieMovieIdRatingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['rating']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['3']['movie']>['rating']['post']>[0]
        options: Parameters<ReturnType<(typeof client)['3']['movie']>['rating']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['3']['movie']>['rating']['post']>[0]
            options: Parameters<ReturnType<(typeof client)['3']['movie']>['rating']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['3'].movie(params).rating.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete3MovieMovieIdRatingKey() {
  return ['3', '/3/movie/{movie_id}/rating', 'DELETE'] as const
}

export function useDelete3MovieMovieIdRating<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['rating']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['movie']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['rating']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['3']['movie']>['rating']['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['3']['movie']>['rating']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete3MovieMovieIdRatingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['movie']>['rating']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['3']['movie']>['rating']['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['3']['movie']>['rating']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['3']['movie']>['rating']['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['3']['movie']>['rating']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['3'].movie(params).rating.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet3NetworkNetworkIdKey(params: Parameters<(typeof client)['3']['network']>[0]) {
  return ['3', '/3/network/{network_id}', params] as const
}

export function useGet3NetworkNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['network']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['network']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3NetworkNetworkIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].network(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3NetworkNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['network']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['network']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3NetworkNetworkIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].network(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3NetworkNetworkIdAlternativeNamesKey(
  params: Parameters<(typeof client)['3']['network']>[0],
) {
  return ['3', '/3/network/{network_id}/alternative_names', params] as const
}

export function useGet3NetworkNetworkIdAlternativeNames<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['network']>['alternative_names']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['network']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['network']>['alternative_names']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['network']>['alternative_names']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3NetworkNetworkIdAlternativeNamesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['network']>['alternative_names']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .network(params)
          .alternative_names.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3NetworkNetworkIdAlternativeNames<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['network']>['alternative_names']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['network']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['network']>['alternative_names']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['network']>['alternative_names']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3NetworkNetworkIdAlternativeNamesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['3']['network']>['alternative_names']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .network(params)
          .alternative_names.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3NetworkNetworkIdImagesKey(
  params: Parameters<(typeof client)['3']['network']>[0],
) {
  return ['3', '/3/network/{network_id}/images', params] as const
}

export function useGet3NetworkNetworkIdImages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['network']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['network']>['images']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3NetworkNetworkIdImagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].network(params).images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3NetworkNetworkIdImages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['network']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['network']>['images']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3NetworkNetworkIdImagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['network']>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].network(params).images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3PersonPopularKey(
  options?: Parameters<(typeof client)['3']['person']['popular']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/person/popular', keyArgs] as const
}

export function useGet3PersonPopular<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['person']['popular']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['person']['popular']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['person']['popular']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3PersonPopularKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['person']['popular']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].person.popular.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3PersonPopular<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['person']['popular']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['person']['popular']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['person']['popular']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3PersonPopularKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['person']['popular']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].person.popular.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3PersonPersonIdKey(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/person/{person_id}', params, keyArgs] as const
}

export function useGet3PersonPersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3PersonPersonIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].person(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3PersonPersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3PersonPersonIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].person(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3PersonPersonIdChangesKey(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/person/{person_id}/changes', params, keyArgs] as const
}

export function useGet3PersonPersonIdChanges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['changes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['changes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3PersonPersonIdChangesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].person(params).changes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3PersonPersonIdChanges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['changes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['changes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3PersonPersonIdChangesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].person(params).changes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3PersonPersonIdCombinedCreditsKey(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/person/{person_id}/combined_credits', params, keyArgs] as const
}

export function useGet3PersonPersonIdCombinedCredits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3PersonPersonIdCombinedCreditsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].person(params).combined_credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3PersonPersonIdCombinedCredits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3PersonPersonIdCombinedCreditsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['combined_credits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].person(params).combined_credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3PersonPersonIdExternalIdsKey(
  params: Parameters<(typeof client)['3']['person']>[0],
) {
  return ['3', '/3/person/{person_id}/external_ids', params] as const
}

export function useGet3PersonPersonIdExternalIds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['external_ids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['external_ids']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['external_ids']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3PersonPersonIdExternalIdsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['external_ids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].person(params).external_ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3PersonPersonIdExternalIds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['external_ids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['external_ids']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['external_ids']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3PersonPersonIdExternalIdsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['external_ids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].person(params).external_ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3PersonPersonIdImagesKey(
  params: Parameters<(typeof client)['3']['person']>[0],
) {
  return ['3', '/3/person/{person_id}/images', params] as const
}

export function useGet3PersonPersonIdImages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['images']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3PersonPersonIdImagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].person(params).images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3PersonPersonIdImages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['images']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3PersonPersonIdImagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].person(params).images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3PersonLatestKey() {
  return ['3', '/3/person/latest'] as const
}

export function useGet3PersonLatest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['person']['latest']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['person']['latest']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['person']['latest']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet3PersonLatestKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['person']['latest']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].person.latest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3PersonLatest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['person']['latest']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['person']['latest']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['person']['latest']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet3PersonLatestKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['person']['latest']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].person.latest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3PersonPersonIdMovieCreditsKey(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/person/{person_id}/movie_credits', params, keyArgs] as const
}

export function useGet3PersonPersonIdMovieCredits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3PersonPersonIdMovieCreditsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].person(params).movie_credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3PersonPersonIdMovieCredits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3PersonPersonIdMovieCreditsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['movie_credits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].person(params).movie_credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3PersonPersonIdTvCreditsKey(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/person/{person_id}/tv_credits', params, keyArgs] as const
}

export function useGet3PersonPersonIdTvCredits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3PersonPersonIdTvCreditsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].person(params).tv_credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3PersonPersonIdTvCredits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3PersonPersonIdTvCreditsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tv_credits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].person(params).tv_credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3PersonPersonIdTaggedImagesKey(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/person/{person_id}/tagged_images', params, keyArgs] as const
}

export function useGet3PersonPersonIdTaggedImages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3PersonPersonIdTaggedImagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].person(params).tagged_images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3PersonPersonIdTaggedImages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3PersonPersonIdTaggedImagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['tagged_images']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].person(params).tagged_images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3PersonPersonIdTranslationsKey(
  params: Parameters<(typeof client)['3']['person']>[0],
) {
  return ['3', '/3/person/{person_id}/translations', params] as const
}

export function useGet3PersonPersonIdTranslations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['translations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['translations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['translations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3PersonPersonIdTranslationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['translations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].person(params).translations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3PersonPersonIdTranslations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['translations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['person']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['translations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['person']>['translations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3PersonPersonIdTranslationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['person']>['translations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].person(params).translations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3ReviewReviewIdKey(params: Parameters<(typeof client)['3']['review']>[0]) {
  return ['3', '/3/review/{review_id}', params] as const
}

export function useGet3ReviewReviewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['review']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['review']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['review']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['review']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3ReviewReviewIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['review']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].review(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3ReviewReviewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['review']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['review']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['review']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['review']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3ReviewReviewIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['review']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].review(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3SearchCollectionKey(
  options: Parameters<(typeof client)['3']['search']['collection']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/search/collection', keyArgs] as const
}

export function useGet3SearchCollection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['collection']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['search']['collection']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['3']['search']['collection']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3SearchCollectionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['search']['collection']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].search.collection.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3SearchCollection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['collection']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['search']['collection']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['3']['search']['collection']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3SearchCollectionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['search']['collection']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].search.collection.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3SearchCompanyKey(
  options: Parameters<(typeof client)['3']['search']['company']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/search/company', keyArgs] as const
}

export function useGet3SearchCompany<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['company']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['search']['company']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['3']['search']['company']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3SearchCompanyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['search']['company']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].search.company.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3SearchCompany<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['company']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['search']['company']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['3']['search']['company']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3SearchCompanyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['search']['company']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].search.company.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3SearchKeywordKey(
  options: Parameters<(typeof client)['3']['search']['keyword']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/search/keyword', keyArgs] as const
}

export function useGet3SearchKeyword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['keyword']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['search']['keyword']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['3']['search']['keyword']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3SearchKeywordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['search']['keyword']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].search.keyword.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3SearchKeyword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['keyword']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['search']['keyword']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['3']['search']['keyword']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3SearchKeywordKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['search']['keyword']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].search.keyword.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3SearchMovieKey(
  options: Parameters<(typeof client)['3']['search']['movie']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/search/movie', keyArgs] as const
}

export function useGet3SearchMovie<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['movie']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['search']['movie']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['3']['search']['movie']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3SearchMovieKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['search']['movie']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].search.movie.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3SearchMovie<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['movie']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['search']['movie']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['3']['search']['movie']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3SearchMovieKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['search']['movie']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].search.movie.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3SearchMultiKey(
  options: Parameters<(typeof client)['3']['search']['multi']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/search/multi', keyArgs] as const
}

export function useGet3SearchMulti<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['multi']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['search']['multi']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['3']['search']['multi']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3SearchMultiKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['search']['multi']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].search.multi.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3SearchMulti<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['multi']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['search']['multi']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['3']['search']['multi']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3SearchMultiKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['search']['multi']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].search.multi.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3SearchPersonKey(
  options: Parameters<(typeof client)['3']['search']['person']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/search/person', keyArgs] as const
}

export function useGet3SearchPerson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['person']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['search']['person']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['3']['search']['person']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3SearchPersonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['search']['person']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].search.person.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3SearchPerson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['search']['person']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['search']['person']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['3']['search']['person']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3SearchPersonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['search']['person']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].search.person.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3SearchTvKey(
  options: Parameters<(typeof client)['3']['search']['tv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/search/tv', keyArgs] as const
}

export function useGet3SearchTv<
  TError = Exclude<Awaited<ReturnType<(typeof client)['3']['search']['tv']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['search']['tv']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['3']['search']['tv']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3SearchTvKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['search']['tv']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].search.tv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3SearchTv<
  TError = Exclude<Awaited<ReturnType<(typeof client)['3']['search']['tv']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['search']['tv']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['3']['search']['tv']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3SearchTvKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['search']['tv']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].search.tv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TrendingAllTimeWindowKey(
  params: Parameters<(typeof client)['3']['trending']['all']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['trending']['all']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/trending/all/{time_window}', params, keyArgs] as const
}

export function useGet3TrendingAllTimeWindow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['all']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['trending']['all']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['all']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['trending']['all']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TrendingAllTimeWindowKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['all']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].trending.all(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TrendingAllTimeWindow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['all']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['trending']['all']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['all']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['trending']['all']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TrendingAllTimeWindowKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['all']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].trending.all(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TrendingMovieTimeWindowKey(
  params: Parameters<(typeof client)['3']['trending']['movie']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['trending']['movie']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/trending/movie/{time_window}', params, keyArgs] as const
}

export function useGet3TrendingMovieTimeWindow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['movie']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['trending']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['movie']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['trending']['movie']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TrendingMovieTimeWindowKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['movie']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].trending.movie(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TrendingMovieTimeWindow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['movie']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['trending']['movie']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['movie']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['trending']['movie']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TrendingMovieTimeWindowKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['movie']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].trending.movie(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TrendingPersonTimeWindowKey(
  params: Parameters<(typeof client)['3']['trending']['person']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['trending']['person']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/trending/person/{time_window}', params, keyArgs] as const
}

export function useGet3TrendingPersonTimeWindow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['person']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['trending']['person']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['person']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['trending']['person']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TrendingPersonTimeWindowKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['person']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].trending.person(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TrendingPersonTimeWindow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['person']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['trending']['person']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['person']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['trending']['person']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TrendingPersonTimeWindowKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['person']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].trending.person(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TrendingTvTimeWindowKey(
  params: Parameters<(typeof client)['3']['trending']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['trending']['tv']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/trending/tv/{time_window}', params, keyArgs] as const
}

export function useGet3TrendingTvTimeWindow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['tv']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['trending']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['tv']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['trending']['tv']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TrendingTvTimeWindowKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['tv']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].trending.tv(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TrendingTvTimeWindow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['tv']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['trending']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['tv']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['trending']['tv']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TrendingTvTimeWindowKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['trending']['tv']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].trending.tv(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvAiringTodayKey(
  options?: Parameters<(typeof client)['3']['tv']['airing_today']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/airing_today', keyArgs] as const
}

export function useGet3TvAiringToday<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['airing_today']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['tv']['airing_today']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['tv']['airing_today']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvAiringTodayKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['tv']['airing_today']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv.airing_today.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvAiringToday<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['airing_today']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['tv']['airing_today']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['tv']['airing_today']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvAiringTodayKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['tv']['airing_today']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv.airing_today.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvOnTheAirKey(
  options?: Parameters<(typeof client)['3']['tv']['on_the_air']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/on_the_air', keyArgs] as const
}

export function useGet3TvOnTheAir<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['on_the_air']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['tv']['on_the_air']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['tv']['on_the_air']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvOnTheAirKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['tv']['on_the_air']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv.on_the_air.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvOnTheAir<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['on_the_air']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['tv']['on_the_air']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['tv']['on_the_air']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvOnTheAirKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['tv']['on_the_air']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv.on_the_air.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvPopularKey(
  options?: Parameters<(typeof client)['3']['tv']['popular']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/popular', keyArgs] as const
}

export function useGet3TvPopular<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['popular']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['tv']['popular']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['tv']['popular']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvPopularKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['tv']['popular']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv.popular.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvPopular<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['popular']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['tv']['popular']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['tv']['popular']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvPopularKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['tv']['popular']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv.popular.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvTopRatedKey(
  options?: Parameters<(typeof client)['3']['tv']['top_rated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/top_rated', keyArgs] as const
}

export function useGet3TvTopRated<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['top_rated']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['tv']['top_rated']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['tv']['top_rated']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvTopRatedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['tv']['top_rated']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv.top_rated.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvTopRated<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['tv']['top_rated']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['tv']['top_rated']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['tv']['top_rated']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvTopRatedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['tv']['top_rated']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv.top_rated.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}', params, keyArgs] as const
}

export function useGet3TvSeriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdAccountStatesKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/account_states', params, keyArgs] as const
}

export function useGet3TvSeriesIdAccountStates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdAccountStatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).account_states.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdAccountStates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdAccountStatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['account_states']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).account_states.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdAggregateCreditsKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/aggregate_credits', params, keyArgs] as const
}

export function useGet3TvSeriesIdAggregateCredits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdAggregateCreditsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).aggregate_credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdAggregateCredits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdAggregateCreditsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['aggregate_credits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).aggregate_credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdAlternativeTitlesKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
) {
  return ['3', '/3/tv/{series_id}/alternative_titles', params] as const
}

export function useGet3TvSeriesIdAlternativeTitles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['alternative_titles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['alternative_titles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['alternative_titles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdAlternativeTitlesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['alternative_titles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).alternative_titles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdAlternativeTitles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['alternative_titles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['alternative_titles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['alternative_titles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdAlternativeTitlesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['alternative_titles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).alternative_titles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdChangesKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/changes', params, keyArgs] as const
}

export function useGet3TvSeriesIdChanges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['changes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['changes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdChangesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).changes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdChanges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['changes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['changes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdChangesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).changes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdContentRatingsKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
) {
  return ['3', '/3/tv/{series_id}/content_ratings', params] as const
}

export function useGet3TvSeriesIdContentRatings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['content_ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['content_ratings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['content_ratings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdContentRatingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['content_ratings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).content_ratings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdContentRatings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['content_ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['content_ratings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['content_ratings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdContentRatingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['content_ratings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).content_ratings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdCreditsKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['credits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/credits', params, keyArgs] as const
}

export function useGet3TvSeriesIdCredits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['credits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['credits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdCreditsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['credits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdCredits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['credits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['credits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['credits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdCreditsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['credits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdEpisodeGroupsKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
) {
  return ['3', '/3/tv/{series_id}/episode_groups', params] as const
}

export function useGet3TvSeriesIdEpisodeGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['episode_groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['episode_groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['episode_groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdEpisodeGroupsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['episode_groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).episode_groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdEpisodeGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['episode_groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['episode_groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['episode_groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdEpisodeGroupsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['episode_groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).episode_groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdExternalIdsKey(params: Parameters<(typeof client)['3']['tv']>[0]) {
  return ['3', '/3/tv/{series_id}/external_ids', params] as const
}

export function useGet3TvSeriesIdExternalIds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['external_ids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['external_ids']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['external_ids']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdExternalIdsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['external_ids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).external_ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdExternalIds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['external_ids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['external_ids']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['external_ids']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdExternalIdsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['external_ids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).external_ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdImagesKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['images']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/images', params, keyArgs] as const
}

export function useGet3TvSeriesIdImages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['images']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdImagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdImages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['images']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdImagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdKeywordsKey(params: Parameters<(typeof client)['3']['tv']>[0]) {
  return ['3', '/3/tv/{series_id}/keywords', params] as const
}

export function useGet3TvSeriesIdKeywords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['keywords']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['keywords']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['keywords']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdKeywordsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['keywords']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).keywords.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdKeywords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['keywords']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['keywords']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['keywords']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdKeywordsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['keywords']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).keywords.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvLatestKey() {
  return ['3', '/3/tv/latest'] as const
}

export function useGet3TvLatest<
  TError = Exclude<Awaited<ReturnType<(typeof client)['3']['tv']['latest']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['tv']['latest']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['tv']['latest']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet3TvLatestKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['tv']['latest']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv.latest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvLatest<
  TError = Exclude<Awaited<ReturnType<(typeof client)['3']['tv']['latest']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['tv']['latest']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['tv']['latest']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet3TvLatestKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['tv']['latest']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv.latest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdListsKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/lists', params, keyArgs] as const
}

export function useGet3TvSeriesIdLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdRecommendationsKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/recommendations', params, keyArgs] as const
}

export function useGet3TvSeriesIdRecommendations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdRecommendationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).recommendations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdRecommendations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdRecommendationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['recommendations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).recommendations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdReviewsKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/reviews', params, keyArgs] as const
}

export function useGet3TvSeriesIdReviews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdReviewsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).reviews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdReviews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdReviewsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['reviews']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).reviews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdScreenedTheatricallyKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
) {
  return ['3', '/3/tv/{series_id}/screened_theatrically', params] as const
}

export function useGet3TvSeriesIdScreenedTheatrically<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['screened_theatrically']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['screened_theatrically']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['screened_theatrically']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdScreenedTheatricallyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['screened_theatrically']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .screened_theatrically.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdScreenedTheatrically<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['screened_theatrically']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['screened_theatrically']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['screened_theatrically']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdScreenedTheatricallyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['screened_theatrically']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .screened_theatrically.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdSimilarKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/similar', params, keyArgs] as const
}

export function useGet3TvSeriesIdSimilar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['similar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['similar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSimilarKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['similar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).similar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdSimilar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['similar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['similar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSimilarKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['similar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).similar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdTranslationsKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
) {
  return ['3', '/3/tv/{series_id}/translations', params] as const
}

export function useGet3TvSeriesIdTranslations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['translations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['translations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['translations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdTranslationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['translations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).translations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdTranslations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['translations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['translations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['translations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdTranslationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['translations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).translations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdVideosKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']>['videos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/videos', params, keyArgs] as const
}

export function useGet3TvSeriesIdVideos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['videos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['videos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdVideosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['videos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdVideos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['videos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['videos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['videos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdVideosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['videos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdWatchProvidersKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
) {
  return ['3', '/3/tv/{series_id}/watch/providers', params] as const
}

export function useGet3TvSeriesIdWatchProviders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['watch']['providers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['watch']['providers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['watch']['providers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdWatchProvidersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['watch']['providers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).watch.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdWatchProviders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['watch']['providers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['watch']['providers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']>['watch']['providers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdWatchProvidersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['watch']['providers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).watch.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost3TvSeriesIdRatingKey() {
  return ['3', '/3/tv/{series_id}/rating', 'POST'] as const
}

export function usePost3TvSeriesIdRating<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['rating']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['rating']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['3']['tv']>['rating']['post']>[0]
        options: Parameters<ReturnType<(typeof client)['3']['tv']>['rating']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost3TvSeriesIdRatingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['rating']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['3']['tv']>['rating']['post']>[0]
        options: Parameters<ReturnType<(typeof client)['3']['tv']>['rating']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['3']['tv']>['rating']['post']>[0]
            options: Parameters<ReturnType<(typeof client)['3']['tv']>['rating']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['3'].tv(params).rating.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete3TvSeriesIdRatingKey() {
  return ['3', '/3/tv/{series_id}/rating', 'DELETE'] as const
}

export function useDelete3TvSeriesIdRating<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['rating']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['rating']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['3']['tv']>['rating']['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['3']['tv']>['rating']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete3TvSeriesIdRatingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']>['rating']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['3']['tv']>['rating']['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['3']['tv']>['rating']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['3']['tv']>['rating']['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['3']['tv']>['rating']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['3'].tv(params).rating.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet3TvSeriesIdSeasonSeasonNumberKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/season/{season_number}', params, params2, keyArgs] as const
}

export function useGet3TvSeriesIdSeasonSeasonNumber<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).season(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdSeasonSeasonNumber<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv(params).season(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdSeasonSeasonNumberAccountStatesKey(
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

export function useGet3TvSeriesIdSeasonSeasonNumberAccountStates<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['account_states']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['account_states']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberAccountStatesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['account_states']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .account_states.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdSeasonSeasonNumberAccountStates<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['account_states']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['account_states']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberAccountStatesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['account_states']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .account_states.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdSeasonSeasonNumberAggregateCreditsKey(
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

export function useGet3TvSeriesIdSeasonSeasonNumberAggregateCredits<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['aggregate_credits']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['aggregate_credits']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberAggregateCreditsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['aggregate_credits']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .aggregate_credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdSeasonSeasonNumberAggregateCredits<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['aggregate_credits']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['aggregate_credits']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberAggregateCreditsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['aggregate_credits']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .aggregate_credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeasonSeasonIdChangesKey(
  params: Parameters<(typeof client)['3']['tv']['season']>[0],
  options?: Parameters<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/season/{season_id}/changes', params, keyArgs] as const
}

export function useGet3TvSeasonSeasonIdChanges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']['season']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeasonSeasonIdChangesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv.season(params).changes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeasonSeasonIdChanges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']['season']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeasonSeasonIdChangesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['season']>['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv.season(params).changes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdSeasonSeasonNumberCreditsKey(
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

export function useGet3TvSeriesIdSeasonSeasonNumberCredits<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['credits']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['credits']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberCreditsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['credits']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdSeasonSeasonNumberCredits<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['credits']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['credits']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberCreditsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['credits']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdSeasonSeasonNumberExternalIdsKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
) {
  return ['3', '/3/tv/{series_id}/season/{season_number}/external_ids', params, params2] as const
}

export function useGet3TvSeriesIdSeasonSeasonNumberExternalIds<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['external_ids']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['external_ids']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberExternalIdsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['external_ids']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .external_ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdSeasonSeasonNumberExternalIds<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['external_ids']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['external_ids']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberExternalIdsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['external_ids']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .external_ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdSeasonSeasonNumberImagesKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['images']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/season/{season_number}/images', params, params2, keyArgs] as const
}

export function useGet3TvSeriesIdSeasonSeasonNumberImages<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['images']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['images']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberImagesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['images']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdSeasonSeasonNumberImages<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['images']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['images']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberImagesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['images']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdSeasonSeasonNumberTranslationsKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
) {
  return ['3', '/3/tv/{series_id}/season/{season_number}/translations', params, params2] as const
}

export function useGet3TvSeriesIdSeasonSeasonNumberTranslations<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['translations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['translations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberTranslationsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['translations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .translations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdSeasonSeasonNumberTranslations<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['translations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['translations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberTranslationsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['translations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .translations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdSeasonSeasonNumberVideosKey(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['videos']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/tv/{series_id}/season/{season_number}/videos', params, params2, keyArgs] as const
}

export function useGet3TvSeriesIdSeasonSeasonNumberVideos<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['videos']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['videos']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberVideosKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['videos']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdSeasonSeasonNumberVideos<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['videos']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['videos']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberVideosKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['videos']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdSeasonSeasonNumberWatchProvidersKey(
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

export function useGet3TvSeriesIdSeasonSeasonNumberWatchProviders<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['watch']['providers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberWatchProvidersKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .watch.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdSeasonSeasonNumberWatchProviders<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['watch']['providers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberWatchProvidersKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .watch.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberKey(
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

export function useGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumber<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .episode(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumber<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .episode(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStatesKey(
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

export function useGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStates<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
      >['account_states']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStatesKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .episode(params3)
          .account_states.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStates<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
      >['account_states']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStatesKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .episode(params3)
          .account_states.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvEpisodeEpisodeIdChangesKey(
  params: Parameters<(typeof client)['3']['tv']['episode']>[0],
) {
  return ['3', '/3/tv/episode/{episode_id}/changes', params] as const
}

export function useGet3TvEpisodeEpisodeIdChanges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']['episode']>['changes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']['episode']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode']>['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']['episode']>['changes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvEpisodeEpisodeIdChangesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode']>['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv.episode(params).changes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvEpisodeEpisodeIdChanges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['3']['tv']['episode']>['changes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']['episode']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode']>['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']['episode']>['changes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvEpisodeEpisodeIdChangesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode']>['changes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv.episode(params).changes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCreditsKey(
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

export function useGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCredits<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
      >['credits']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCreditsKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .episode(params3)
          .credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCredits<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
      >['credits']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCreditsKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .episode(params3)
          .credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIdsKey(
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

export function useGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIds<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
      >['external_ids']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIdsKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .episode(params3)
          .external_ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIds<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
      >['external_ids']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIdsKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .episode(params3)
          .external_ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImagesKey(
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

export function useGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImages<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
      >['images']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImagesKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .episode(params3)
          .images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImages<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
      >['images']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImagesKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .episode(params3)
          .images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslationsKey(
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

export function useGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslations<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
      >['translations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslationsKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .episode(params3)
          .translations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslations<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
      >['translations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslationsKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .episode(params3)
          .translations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideosKey(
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

export function useGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideos<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
      >['videos']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideosKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .episode(params3)
          .videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideos<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']
      >['videos']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideosKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .episode(params3)
          .videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRatingKey() {
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/rating',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRatingKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .episode(params3)
          .rating.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRatingKey() {
  return [
    '3',
    '/3/tv/{series_id}/season/{season_number}/episode/{episode_number}/rating',
    'DELETE',
  ] as const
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
>(
  params: Parameters<(typeof client)['3']['tv']>[0],
  params2: Parameters<ReturnType<(typeof client)['3']['tv']>['season']>[0],
  params3: Parameters<ReturnType<ReturnType<(typeof client)['3']['tv']>['season']>['episode']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRatingKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['3']
          .tv(params)
          .season(params2)
          .episode(params3)
          .rating.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet3TvEpisodeGroupTvEpisodeGroupIdKey(
  params: Parameters<(typeof client)['3']['tv']['episode_group']>[0],
) {
  return ['3', '/3/tv/episode_group/{tv_episode_group_id}', params] as const
}

export function useGet3TvEpisodeGroupTvEpisodeGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode_group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']['episode_group']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode_group']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']['episode_group']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvEpisodeGroupTvEpisodeGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode_group']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv.episode_group(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3TvEpisodeGroupTvEpisodeGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode_group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['3']['tv']['episode_group']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode_group']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['3']['tv']['episode_group']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3TvEpisodeGroupTvEpisodeGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['3']['tv']['episode_group']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].tv.episode_group(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3WatchProvidersRegionsKey(
  options?: Parameters<(typeof client)['3']['watch']['providers']['regions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/watch/providers/regions', keyArgs] as const
}

export function useGet3WatchProvidersRegions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['watch']['providers']['regions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['watch']['providers']['regions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['watch']['providers']['regions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3WatchProvidersRegionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['watch']['providers']['regions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].watch.providers.regions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3WatchProvidersRegions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['watch']['providers']['regions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['watch']['providers']['regions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['watch']['providers']['regions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3WatchProvidersRegionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['watch']['providers']['regions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].watch.providers.regions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3WatchProvidersMovieKey(
  options?: Parameters<(typeof client)['3']['watch']['providers']['movie']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/watch/providers/movie', keyArgs] as const
}

export function useGet3WatchProvidersMovie<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['watch']['providers']['movie']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['watch']['providers']['movie']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['watch']['providers']['movie']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3WatchProvidersMovieKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['watch']['providers']['movie']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].watch.providers.movie.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3WatchProvidersMovie<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['watch']['providers']['movie']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['watch']['providers']['movie']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['watch']['providers']['movie']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3WatchProvidersMovieKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['watch']['providers']['movie']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].watch.providers.movie.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet3WatchProvidersTvKey(
  options?: Parameters<(typeof client)['3']['watch']['providers']['tv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['3', '/3/watch/providers/tv', keyArgs] as const
}

export function useGet3WatchProvidersTv<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['watch']['providers']['tv']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['watch']['providers']['tv']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['watch']['providers']['tv']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3WatchProvidersTvKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['watch']['providers']['tv']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].watch.providers.tv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet3WatchProvidersTv<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['3']['watch']['providers']['tv']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['3']['watch']['providers']['tv']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['3']['watch']['providers']['tv']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet3WatchProvidersTvKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['3']['watch']['providers']['tv']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['3'].watch.providers.tv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
