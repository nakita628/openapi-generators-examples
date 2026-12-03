import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getGetstateabbreviationKey() {
  return ['getstateabbreviation'] as const
}

export function getGetstateabbreviationQueryKey(
  options: Parameters<typeof client.getstateabbreviation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getstateabbreviation', '/getstateabbreviation', keyArgs] as const
}

export function getGetstateabbreviationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.getstateabbreviation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getstateabbreviation.get>>['error'], null>,
>(options: Parameters<typeof client.getstateabbreviation.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getstateabbreviation.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetstateabbreviationQueryKey>
  >({
    queryKey: getGetstateabbreviationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getstateabbreviation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetstateabbreviation<
  TData = Extract<
    Awaited<ReturnType<typeof client.getstateabbreviation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getstateabbreviation.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.getstateabbreviation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGetstateabbreviationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getstateabbreviation.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetstateabbreviationQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
