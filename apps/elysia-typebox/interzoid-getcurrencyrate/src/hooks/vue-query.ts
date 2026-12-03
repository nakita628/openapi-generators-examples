import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getGetcurrencyrateKey() {
  return ['getcurrencyrate'] as const
}

export function getGetcurrencyrateQueryKey(
  options: Parameters<typeof client.getcurrencyrate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getcurrencyrate', '/getcurrencyrate', keyArgs] as const
}

export function getGetcurrencyrateQueryOptions(
  options: Parameters<typeof client.getcurrencyrate.get>[0],
) {
  return {
    queryKey: getGetcurrencyrateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getcurrencyrate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetcurrencyrate<
  TData = Extract<Awaited<ReturnType<typeof client.getcurrencyrate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcurrencyrate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getcurrencyrate.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getcurrencyrate.get>>, { error: null }>['data'],
          ReturnType<typeof getGetcurrencyrateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getcurrencyrate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetcurrencyrateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getcurrencyrate.get({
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
