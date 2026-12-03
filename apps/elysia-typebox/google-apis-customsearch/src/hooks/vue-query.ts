import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getCustomsearchV1QueryOptions(
  options?: Parameters<typeof client.customsearch.v1.get>[0],
) {
  return {
    queryKey: getCustomsearchV1QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.customsearch.v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCustomsearchV1<
  TData = Extract<Awaited<ReturnType<typeof client.customsearch.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customsearch.v1.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.customsearch.v1.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.customsearch.v1.get>>, { error: null }>['data'],
          ReturnType<typeof getCustomsearchV1QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customsearch.v1.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCustomsearchV1QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.customsearch.v1.get({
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

export function getCustomsearchV1SiterestrictQueryKey(
  options?: Parameters<typeof client.customsearch.v1.siterestrict.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customsearch', '/customsearch/v1/siterestrict', keyArgs] as const
}

export function getCustomsearchV1SiterestrictQueryOptions(
  options?: Parameters<typeof client.customsearch.v1.siterestrict.get>[0],
) {
  return {
    queryKey: getCustomsearchV1SiterestrictQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.customsearch.v1.siterestrict.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCustomsearchV1Siterestrict<
  TData = Extract<
    Awaited<ReturnType<typeof client.customsearch.v1.siterestrict.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.customsearch.v1.siterestrict.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.customsearch.v1.siterestrict.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.customsearch.v1.siterestrict.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomsearchV1SiterestrictQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customsearch.v1.siterestrict.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCustomsearchV1SiterestrictQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.customsearch.v1.siterestrict.get({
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
