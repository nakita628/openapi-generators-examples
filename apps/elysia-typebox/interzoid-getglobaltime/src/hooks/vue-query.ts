import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getGetglobaltimeKey() {
  return ['getglobaltime'] as const
}

export function getGetglobaltimeQueryKey(options: Parameters<typeof client.getglobaltime.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getglobaltime', '/getglobaltime', keyArgs] as const
}

export function getGetglobaltimeQueryOptions(
  options: Parameters<typeof client.getglobaltime.get>[0],
) {
  return {
    queryKey: getGetglobaltimeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getglobaltime.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetglobaltime<
  TData = Extract<Awaited<ReturnType<typeof client.getglobaltime.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getglobaltime.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getglobaltime.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getglobaltime.get>>, { error: null }>['data'],
          ReturnType<typeof getGetglobaltimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getglobaltime.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetglobaltimeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getglobaltime.get({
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
