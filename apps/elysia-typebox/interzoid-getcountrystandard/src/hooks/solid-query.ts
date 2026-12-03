import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getGetcountrystandardKey() {
  return ['getcountrystandard'] as const
}

export function getGetcountrystandardQueryKey(
  options: Parameters<typeof client.getcountrystandard.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getcountrystandard', '/getcountrystandard', keyArgs] as const
}

export function getGetcountrystandardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.getcountrystandard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcountrystandard.get>>['error'], null>,
>(options: Parameters<typeof client.getcountrystandard.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getcountrystandard.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetcountrystandardQueryKey>
  >({
    queryKey: getGetcountrystandardQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getcountrystandard.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetcountrystandard<
  TData = Extract<
    Awaited<ReturnType<typeof client.getcountrystandard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getcountrystandard.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.getcountrystandard.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGetcountrystandardQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getcountrystandard.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetcountrystandardQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
