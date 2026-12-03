import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function getGetcurrencyrateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getcurrencyrate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcurrencyrate.get>>['error'], null>,
>(options: Parameters<typeof client.getcurrencyrate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getcurrencyrate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetcurrencyrateQueryKey>
  >({
    queryKey: getGetcurrencyrateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getcurrencyrate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetcurrencyrate<
  TData = Extract<Awaited<ReturnType<typeof client.getcurrencyrate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcurrencyrate.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.getcurrencyrate.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetcurrencyrateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getcurrencyrate.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetcurrencyrateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
