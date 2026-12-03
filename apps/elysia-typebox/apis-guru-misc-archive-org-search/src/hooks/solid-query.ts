import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getSearchKey() {
  return ['search'] as const
}

export function getSearchV1FieldsQueryKey(
  options?: Parameters<typeof client.search.v1.fields.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/v1/fields', keyArgs] as const
}

export function getSearchV1FieldsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.v1.fields.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.v1.fields.get>>['error'], null>,
>(options?: Parameters<typeof client.search.v1.fields.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.v1.fields.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchV1FieldsQueryKey>
  >({
    queryKey: getSearchV1FieldsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.v1.fields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchV1Fields<
  TData = Extract<Awaited<ReturnType<typeof client.search.v1.fields.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.v1.fields.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.search.v1.fields.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSearchV1FieldsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.v1.fields.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchV1FieldsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSearchV1OrganicQueryKey(
  options?: Parameters<typeof client.search.v1.organic.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/v1/organic', keyArgs] as const
}

export function getSearchV1OrganicQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.v1.organic.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.v1.organic.get>>['error'], null>,
>(options?: Parameters<typeof client.search.v1.organic.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.v1.organic.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchV1OrganicQueryKey>
  >({
    queryKey: getSearchV1OrganicQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.v1.organic.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchV1Organic<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.v1.organic.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.v1.organic.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.v1.organic.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchV1OrganicQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.v1.organic.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchV1OrganicQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSearchV1ScrapeQueryKey(
  options?: Parameters<typeof client.search.v1.scrape.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/v1/scrape', keyArgs] as const
}

export function getSearchV1ScrapeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.v1.scrape.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.v1.scrape.get>>['error'], null>,
>(options?: Parameters<typeof client.search.v1.scrape.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.v1.scrape.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchV1ScrapeQueryKey>
  >({
    queryKey: getSearchV1ScrapeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.v1.scrape.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchV1Scrape<
  TData = Extract<Awaited<ReturnType<typeof client.search.v1.scrape.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.v1.scrape.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.search.v1.scrape.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSearchV1ScrapeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.v1.scrape.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchV1ScrapeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
