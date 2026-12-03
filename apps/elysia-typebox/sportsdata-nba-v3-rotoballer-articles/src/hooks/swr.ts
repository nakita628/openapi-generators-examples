import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getFormatKey() {
  return ['{format}'] as const
}

export function getGetFormatRotoBallerArticlesKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/RotoBallerArticles', params] as const
}

export function useGetFormatRotoBallerArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['RotoBallerArticles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['RotoBallerArticles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['RotoBallerArticles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatRotoBallerArticlesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['RotoBallerArticles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).RotoBallerArticles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFormatRotoBallerArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['RotoBallerArticles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['RotoBallerArticles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['RotoBallerArticles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatRotoBallerArticlesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['RotoBallerArticles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).RotoBallerArticles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFormatRotoBallerArticlesByDateDateKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerArticlesByDate']>[0],
) {
  return ['{format}', '/{format}/RotoBallerArticlesByDate/{date}', params, params2] as const
}

export function useGetFormatRotoBallerArticlesByDateDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByDate']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerArticlesByDate']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByDate']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RotoBallerArticlesByDate']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatRotoBallerArticlesByDateDateKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByDate']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .RotoBallerArticlesByDate(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFormatRotoBallerArticlesByDateDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByDate']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerArticlesByDate']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByDate']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RotoBallerArticlesByDate']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatRotoBallerArticlesByDateDateKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByDate']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .RotoBallerArticlesByDate(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFormatRotoBallerArticlesByPlayerIDPlayeridKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>[0],
) {
  return ['{format}', '/{format}/RotoBallerArticlesByPlayerID/{playerid}', params, params2] as const
}

export function useGetFormatRotoBallerArticlesByPlayerIDPlayerid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatRotoBallerArticlesByPlayerIDPlayeridKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .RotoBallerArticlesByPlayerID(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFormatRotoBallerArticlesByPlayerIDPlayerid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFormatRotoBallerArticlesByPlayerIDPlayeridKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['RotoBallerArticlesByPlayerID']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .RotoBallerArticlesByPlayerID(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
