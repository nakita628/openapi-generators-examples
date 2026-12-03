import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getCityKey() {
  return ['city'] as const
}

export function getCityQueryKey(options: Parameters<typeof client.city.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['city', '/city', keyArgs] as const
}

export function getCityQueryOptions(options: Parameters<typeof client.city.get>[0]) {
  return {
    queryKey: getCityQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.city.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCity<
  TData = Extract<Awaited<ReturnType<typeof client.city.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.city.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.city.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.city.get>>, { error: null }>['data'],
          ReturnType<typeof getCityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.city.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCityQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.city.get({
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
