import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getTimestagsKey() {
  return ['timestags'] as const
}

export function getTimestagsQueryKey(options: Parameters<typeof client.timestags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['timestags', '/timestags', keyArgs] as const
}

export function getTimestagsQueryOptions(options: Parameters<typeof client.timestags.get>[0]) {
  return {
    queryKey: getTimestagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.timestags.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTimestags<
  TData = Extract<Awaited<ReturnType<typeof client.timestags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timestags.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.timestags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.timestags.get>>, { error: null }>['data'],
          ReturnType<typeof getTimestagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.timestags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTimestagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.timestags.get({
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
