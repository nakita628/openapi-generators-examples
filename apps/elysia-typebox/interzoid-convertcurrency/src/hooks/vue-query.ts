import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getConvertcurrencyKey() {
  return ['convertcurrency'] as const
}

export function getConvertcurrencyQueryKey(
  options: Parameters<typeof client.convertcurrency.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['convertcurrency', '/convertcurrency', keyArgs] as const
}

export function getConvertcurrencyQueryOptions(
  options: Parameters<typeof client.convertcurrency.get>[0],
) {
  return {
    queryKey: getConvertcurrencyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.convertcurrency.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConvertcurrency<
  TData = Extract<Awaited<ReturnType<typeof client.convertcurrency.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.convertcurrency.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.convertcurrency.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.convertcurrency.get>>, { error: null }>['data'],
          ReturnType<typeof getConvertcurrencyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.convertcurrency.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConvertcurrencyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.convertcurrency.get({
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
