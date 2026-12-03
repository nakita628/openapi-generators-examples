import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getGetcountrymatchKey() {
  return ['getcountrymatch'] as const
}

export function getGetcountrymatchQueryKey(
  options: Parameters<typeof client.getcountrymatch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getcountrymatch', '/getcountrymatch', keyArgs] as const
}

export function getGetcountrymatchQueryOptions(
  options: Parameters<typeof client.getcountrymatch.get>[0],
) {
  return {
    queryKey: getGetcountrymatchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getcountrymatch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetcountrymatch<
  TData = Extract<Awaited<ReturnType<typeof client.getcountrymatch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcountrymatch.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getcountrymatch.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getcountrymatch.get>>, { error: null }>['data'],
          ReturnType<typeof getGetcountrymatchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getcountrymatch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetcountrymatchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getcountrymatch.get({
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
