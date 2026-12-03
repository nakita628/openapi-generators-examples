import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getCustomsearchKey() {
  return ['customsearch'] as const
}

export function getCustomsearchV1QueryKey(
  options?: Parameters<typeof client.customsearch.v1.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customsearch', '/customsearch/v1', keyArgs] as const
}

export function getCustomsearchV1QueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.customsearch.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customsearch.v1.get>>['error'], null>,
>(options?: Parameters<typeof client.customsearch.v1.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.customsearch.v1.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCustomsearchV1QueryKey>
  >({
    queryKey: getCustomsearchV1QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.customsearch.v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCustomsearchV1<
  TData = Extract<Awaited<ReturnType<typeof client.customsearch.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customsearch.v1.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.customsearch.v1.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCustomsearchV1QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customsearch.v1.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCustomsearchV1QueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCustomsearchV1SiterestrictQueryKey(
  options?: Parameters<typeof client.customsearch.v1.siterestrict.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customsearch', '/customsearch/v1/siterestrict', keyArgs] as const
}

export function getCustomsearchV1SiterestrictQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.customsearch.v1.siterestrict.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.customsearch.v1.siterestrict.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.customsearch.v1.siterestrict.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.customsearch.v1.siterestrict.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomsearchV1SiterestrictQueryKey>
  >({
    queryKey: getCustomsearchV1SiterestrictQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.customsearch.v1.siterestrict.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCustomsearchV1Siterestrict<
  TData = Extract<
    Awaited<ReturnType<typeof client.customsearch.v1.siterestrict.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.customsearch.v1.siterestrict.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.customsearch.v1.siterestrict.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCustomsearchV1SiterestrictQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customsearch.v1.siterestrict.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCustomsearchV1SiterestrictQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
