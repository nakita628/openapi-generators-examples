import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getSearchV1FieldsQueryOptions(
  options?: Parameters<typeof client.search.v1.fields.get>[0],
) {
  return {
    queryKey: getSearchV1FieldsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.v1.fields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchV1Fields<
  TData = Extract<Awaited<ReturnType<typeof client.search.v1.fields.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.v1.fields.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.search.v1.fields.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.search.v1.fields.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchV1FieldsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.v1.fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchV1FieldsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.v1.fields.get({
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

export function getSearchV1OrganicQueryKey(
  options?: Parameters<typeof client.search.v1.organic.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/v1/organic', keyArgs] as const
}

export function getSearchV1OrganicQueryOptions(
  options?: Parameters<typeof client.search.v1.organic.get>[0],
) {
  return {
    queryKey: getSearchV1OrganicQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.v1.organic.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchV1Organic<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.v1.organic.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.v1.organic.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.v1.organic.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.search.v1.organic.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchV1OrganicQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.v1.organic.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchV1OrganicQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.v1.organic.get({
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

export function getSearchV1ScrapeQueryKey(
  options?: Parameters<typeof client.search.v1.scrape.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/v1/scrape', keyArgs] as const
}

export function getSearchV1ScrapeQueryOptions(
  options?: Parameters<typeof client.search.v1.scrape.get>[0],
) {
  return {
    queryKey: getSearchV1ScrapeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.v1.scrape.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchV1Scrape<
  TData = Extract<Awaited<ReturnType<typeof client.search.v1.scrape.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.v1.scrape.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.search.v1.scrape.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.search.v1.scrape.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchV1ScrapeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.v1.scrape.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchV1ScrapeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.v1.scrape.get({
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
