import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getCmsKey() {
  return ['cms'] as const
}

export function getGetCmsSiteSearch202609IndexedDataContentIdKey(
  params: Parameters<(typeof client.cms)['site-search']['2026-09']['indexed-data']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms)['site-search']['2026-09']['indexed-data']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/site-search/2026-09/indexed-data/{contentId}', params, keyArgs] as const
}

export function useGetCmsSiteSearch202609IndexedDataContentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['site-search']['2026-09']['indexed-data']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['site-search']['2026-09']['indexed-data']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms)['site-search']['2026-09']['indexed-data']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms)['site-search']['2026-09']['indexed-data']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsSiteSearch202609IndexedDataContentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms)['site-search']['2026-09']['indexed-data']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms['site-search']['2026-09']
          ['indexed-data'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsSiteSearch202609IndexedDataContentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['site-search']['2026-09']['indexed-data']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['site-search']['2026-09']['indexed-data']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms)['site-search']['2026-09']['indexed-data']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms)['site-search']['2026-09']['indexed-data']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsSiteSearch202609IndexedDataContentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms)['site-search']['2026-09']['indexed-data']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms['site-search']['2026-09']
          ['indexed-data'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCmsSiteSearch202609SearchKey(
  options?: Parameters<(typeof client.cms)['site-search']['2026-09']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/site-search/2026-09/search', keyArgs] as const
}

export function useGetCmsSiteSearch202609Search<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms)['site-search']['2026-09']['search']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms)['site-search']['2026-09']['search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms)['site-search']['2026-09']['search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsSiteSearch202609SearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.cms)['site-search']['2026-09']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms['site-search']['2026-09'].search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsSiteSearch202609Search<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms)['site-search']['2026-09']['search']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms)['site-search']['2026-09']['search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms)['site-search']['2026-09']['search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsSiteSearch202609SearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.cms)['site-search']['2026-09']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms['site-search']['2026-09'].search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
