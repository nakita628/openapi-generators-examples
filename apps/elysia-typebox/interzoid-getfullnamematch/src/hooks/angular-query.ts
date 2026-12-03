import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getGetfullnamematchKey() {
  return ['getfullnamematch'] as const
}

export function getGetfullnamematchQueryKey(
  options: Parameters<typeof client.getfullnamematch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getfullnamematch', '/getfullnamematch', keyArgs] as const
}

export function getGetfullnamematchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getfullnamematch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getfullnamematch.get>>['error'], null>,
>(options: Parameters<typeof client.getfullnamematch.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getfullnamematch.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetfullnamematchQueryKey>
  >({
    queryKey: getGetfullnamematchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getfullnamematch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGetfullnamematch<
  TData = Extract<Awaited<ReturnType<typeof client.getfullnamematch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getfullnamematch.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getfullnamematch.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetfullnamematchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getfullnamematch.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetfullnamematchQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
