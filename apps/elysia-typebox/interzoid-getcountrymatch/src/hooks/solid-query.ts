import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function getGetcountrymatchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getcountrymatch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcountrymatch.get>>['error'], null>,
>(options: Parameters<typeof client.getcountrymatch.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getcountrymatch.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetcountrymatchQueryKey>
  >({
    queryKey: getGetcountrymatchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getcountrymatch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetcountrymatch<
  TData = Extract<Awaited<ReturnType<typeof client.getcountrymatch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcountrymatch.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.getcountrymatch.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetcountrymatchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getcountrymatch.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetcountrymatchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
