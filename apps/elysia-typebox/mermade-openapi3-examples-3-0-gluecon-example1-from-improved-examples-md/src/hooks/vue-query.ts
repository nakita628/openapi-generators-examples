import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getNamesKey() {
  return ['names'] as const
}

export function getNamesQueryKey() {
  return ['names', '/names'] as const
}

export function getNamesQueryOptions(options?: Parameters<typeof client.names.get>[0]) {
  return {
    queryKey: getNamesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNames<
  TData = Extract<Awaited<ReturnType<typeof client.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.names.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.names.get>>, { error: null }>['data'],
          ReturnType<typeof getNamesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNamesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.names.get({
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
