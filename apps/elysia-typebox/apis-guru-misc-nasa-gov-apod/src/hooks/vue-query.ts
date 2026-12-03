import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getApodKey() {
  return ['apod'] as const
}

export function getApodQueryKey(options?: Parameters<typeof client.apod.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apod', '/apod', keyArgs] as const
}

export function getApodQueryOptions(options?: Parameters<typeof client.apod.get>[0]) {
  return {
    queryKey: getApodQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apod.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApod<
  TData = Extract<Awaited<ReturnType<typeof client.apod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apod.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.apod.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.apod.get>>, { error: null }>['data'],
          ReturnType<typeof getApodQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apod.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApodQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apod.get({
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
