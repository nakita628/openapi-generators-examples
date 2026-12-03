import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getCmsKey() {
  return ['cms'] as const
}

export function getCmsSiteSearch202609IndexedDataContentIdQueryKey(
  params: Parameters<(typeof client.cms)['site-search']['2026-09']['indexed-data']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms)['site-search']['2026-09']['indexed-data']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/site-search/2026-09/indexed-data/{contentId}', params, keyArgs] as const
}

export function getCmsSiteSearch202609IndexedDataContentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['site-search']['2026-09']['indexed-data']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['site-search']['2026-09']['indexed-data']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['site-search']['2026-09']['indexed-data']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms)['site-search']['2026-09']['indexed-data']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.cms)['site-search']['2026-09']['indexed-data']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsSiteSearch202609IndexedDataContentIdQueryKey>
  >({
    queryKey: getCmsSiteSearch202609IndexedDataContentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms['site-search']['2026-09']
        ['indexed-data'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCmsSiteSearch202609IndexedDataContentId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['site-search']['2026-09']['indexed-data']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['site-search']['2026-09']['indexed-data']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.cms)['site-search']['2026-09']['indexed-data']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.cms)['site-search']['2026-09']['indexed-data']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCmsSiteSearch202609IndexedDataContentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms)['site-search']['2026-09']['indexed-data']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCmsSiteSearch202609IndexedDataContentIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCmsSiteSearch202609SearchQueryKey(
  options?: Parameters<(typeof client.cms)['site-search']['2026-09']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/site-search/2026-09/search', keyArgs] as const
}

export function getCmsSiteSearch202609SearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms)['site-search']['2026-09']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms)['site-search']['2026-09']['search']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.cms)['site-search']['2026-09']['search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms)['site-search']['2026-09']['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsSiteSearch202609SearchQueryKey>
  >({
    queryKey: getCmsSiteSearch202609SearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms['site-search']['2026-09'].search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCmsSiteSearch202609Search<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms)['site-search']['2026-09']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms)['site-search']['2026-09']['search']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.cms)['site-search']['2026-09']['search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCmsSiteSearch202609SearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms)['site-search']['2026-09']['search']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCmsSiteSearch202609SearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
