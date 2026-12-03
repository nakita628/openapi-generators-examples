import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getGlobalpageloadKey() {
  return ['globalpageload'] as const
}

export function getGlobalpageloadQueryKey(
  options: Parameters<typeof client.globalpageload.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['globalpageload', '/globalpageload', keyArgs] as const
}

export function getGlobalpageloadQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.globalpageload.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.globalpageload.get>>['error'], null>,
>(options: Parameters<typeof client.globalpageload.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.globalpageload.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGlobalpageloadQueryKey>
  >({
    queryKey: getGlobalpageloadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.globalpageload.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGlobalpageload<
  TData = Extract<Awaited<ReturnType<typeof client.globalpageload.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.globalpageload.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.globalpageload.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGlobalpageloadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.globalpageload.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGlobalpageloadQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
