import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getGetfullnamematchKey() {
  return ['getfullnamematch'] as const
}

export function getGetfullnamematchQueryKey(
  options: Parameters<typeof client.getfullnamematch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getfullnamematch', '/getfullnamematch', keyArgs] as const
}

export function getGetfullnamematchQueryOptions(
  options: Parameters<typeof client.getfullnamematch.get>[0],
) {
  return {
    queryKey: getGetfullnamematchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getfullnamematch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetfullnamematch<
  TData = Extract<Awaited<ReturnType<typeof client.getfullnamematch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getfullnamematch.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getfullnamematch.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getfullnamematch.get>>, { error: null }>['data'],
          ReturnType<typeof getGetfullnamematchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getfullnamematch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetfullnamematchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getfullnamematch.get({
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
