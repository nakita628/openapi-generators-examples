import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getCmsKey() {
  return ['cms'] as const
}

export function getCmsSiteSearch202609IndexedDataContentIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.cms)['site-search']['2026-09']['indexed-data']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.cms)['site-search']['2026-09']['indexed-data']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'cms',
    '/cms/site-search/2026-09/indexed-data/{contentId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCmsSiteSearch202609IndexedDataContentIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.cms)['site-search']['2026-09']['indexed-data']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.cms)['site-search']['2026-09']['indexed-data']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCmsSiteSearch202609IndexedDataContentIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cms['site-search']['2026-09']
        ['indexed-data'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCmsSiteSearch202609IndexedDataContentId<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.cms)['site-search']['2026-09']['indexed-data']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.cms)['site-search']['2026-09']['indexed-data']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCmsSiteSearch202609IndexedDataContentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms)['site-search']['2026-09']['indexed-data']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCmsSiteSearch202609IndexedDataContentIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cms['site-search']['2026-09']
          ['indexed-data'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCmsSiteSearch202609SearchQueryKey(
  options?: Parameters<(typeof client.cms)['site-search']['2026-09']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/site-search/2026-09/search', keyArgs] as const
}

export function getCmsSiteSearch202609SearchQueryOptions(
  options?: Parameters<(typeof client.cms)['site-search']['2026-09']['search']['get']>[0],
) {
  return {
    queryKey: getCmsSiteSearch202609SearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cms['site-search']['2026-09'].search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCmsSiteSearch202609Search<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms)['site-search']['2026-09']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms)['site-search']['2026-09']['search']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.cms)['site-search']['2026-09']['search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.cms)['site-search']['2026-09']['search']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCmsSiteSearch202609SearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms)['site-search']['2026-09']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCmsSiteSearch202609SearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cms['site-search']['2026-09'].search.get({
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
