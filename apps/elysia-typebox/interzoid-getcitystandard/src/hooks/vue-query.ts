import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getGetcitystandardKey() {
  return ['getcitystandard'] as const
}

export function getGetcitystandardQueryKey(
  options: Parameters<typeof client.getcitystandard.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getcitystandard', '/getcitystandard', keyArgs] as const
}

export function getGetcitystandardQueryOptions(
  options: Parameters<typeof client.getcitystandard.get>[0],
) {
  return {
    queryKey: getGetcitystandardQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getcitystandard.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetcitystandard<
  TData = Extract<Awaited<ReturnType<typeof client.getcitystandard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcitystandard.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getcitystandard.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getcitystandard.get>>, { error: null }>['data'],
          ReturnType<typeof getGetcitystandardQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getcitystandard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetcitystandardQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getcitystandard.get({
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
