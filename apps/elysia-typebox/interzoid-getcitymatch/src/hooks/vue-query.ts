import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getGetcitymatchKey() {
  return ['getcitymatch'] as const
}

export function getGetcitymatchQueryKey(options: Parameters<typeof client.getcitymatch.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getcitymatch', '/getcitymatch', keyArgs] as const
}

export function getGetcitymatchQueryOptions(
  options: Parameters<typeof client.getcitymatch.get>[0],
) {
  return {
    queryKey: getGetcitymatchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getcitymatch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetcitymatch<
  TData = Extract<Awaited<ReturnType<typeof client.getcitymatch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcitymatch.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getcitymatch.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getcitymatch.get>>, { error: null }>['data'],
          ReturnType<typeof getGetcitymatchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getcitymatch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetcitymatchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getcitymatch.get({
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
