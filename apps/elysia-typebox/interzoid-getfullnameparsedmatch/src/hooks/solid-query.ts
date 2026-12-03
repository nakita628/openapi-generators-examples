import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getGetfullnameparsedmatchKey() {
  return ['getfullnameparsedmatch'] as const
}

export function getGetfullnameparsedmatchQueryKey(
  options: Parameters<typeof client.getfullnameparsedmatch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getfullnameparsedmatch', '/getfullnameparsedmatch', keyArgs] as const
}

export function getGetfullnameparsedmatchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.getfullnameparsedmatch.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getfullnameparsedmatch.get>>['error'], null>,
>(options: Parameters<typeof client.getfullnameparsedmatch.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getfullnameparsedmatch.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetfullnameparsedmatchQueryKey>
  >({
    queryKey: getGetfullnameparsedmatchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getfullnameparsedmatch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetfullnameparsedmatch<
  TData = Extract<
    Awaited<ReturnType<typeof client.getfullnameparsedmatch.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getfullnameparsedmatch.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.getfullnameparsedmatch.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGetfullnameparsedmatchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getfullnameparsedmatch.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetfullnameparsedmatchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
