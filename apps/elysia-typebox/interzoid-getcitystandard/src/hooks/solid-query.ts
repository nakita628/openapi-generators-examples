import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function getGetcitystandardQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getcitystandard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcitystandard.get>>['error'], null>,
>(options: Parameters<typeof client.getcitystandard.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getcitystandard.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetcitystandardQueryKey>
  >({
    queryKey: getGetcitystandardQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getcitystandard.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetcitystandard<
  TData = Extract<Awaited<ReturnType<typeof client.getcitystandard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcitystandard.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.getcitystandard.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetcitystandardQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getcitystandard.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetcitystandardQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
