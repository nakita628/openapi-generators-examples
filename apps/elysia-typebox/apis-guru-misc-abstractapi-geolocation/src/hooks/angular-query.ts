import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1IndexQueryKey(options: Parameters<typeof client.v1.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/', keyArgs] as const
}

export function getV1IndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.get>>['error'], null>,
>(options: Parameters<typeof client.v1.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1IndexQueryKey>
  >({
    queryKey: getV1IndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1Index<
  TData = Extract<Awaited<ReturnType<typeof client.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1IndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
