import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getGetcompanymatchKey() {
  return ['getcompanymatch'] as const
}

export function getGetcompanymatchQueryKey(
  options: Parameters<typeof client.getcompanymatch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getcompanymatch', '/getcompanymatch', keyArgs] as const
}

export function getGetcompanymatchQueryOptions(
  options: Parameters<typeof client.getcompanymatch.get>[0],
) {
  return {
    queryKey: getGetcompanymatchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getcompanymatch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetcompanymatch<
  TData = Extract<Awaited<ReturnType<typeof client.getcompanymatch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcompanymatch.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getcompanymatch.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getcompanymatch.get>>, { error: null }>['data'],
          ReturnType<typeof getGetcompanymatchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getcompanymatch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetcompanymatchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getcompanymatch.get({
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
