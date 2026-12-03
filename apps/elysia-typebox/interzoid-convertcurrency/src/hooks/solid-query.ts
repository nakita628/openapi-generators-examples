import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function getConvertcurrencyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.convertcurrency.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.convertcurrency.get>>['error'], null>,
>(options: Parameters<typeof client.convertcurrency.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.convertcurrency.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConvertcurrencyQueryKey>
  >({
    queryKey: getConvertcurrencyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.convertcurrency.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createConvertcurrency<
  TData = Extract<Awaited<ReturnType<typeof client.convertcurrency.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.convertcurrency.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.convertcurrency.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getConvertcurrencyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.convertcurrency.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getConvertcurrencyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
