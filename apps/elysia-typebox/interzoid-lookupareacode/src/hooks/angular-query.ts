import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getGetareacodeKey() {
  return ['getareacode'] as const
}

export function getGetareacodeQueryKey(options: Parameters<typeof client.getareacode.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getareacode', '/getareacode', keyArgs] as const
}

export function getGetareacodeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getareacode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getareacode.get>>['error'], null>,
>(options: Parameters<typeof client.getareacode.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getareacode.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetareacodeQueryKey>
  >({
    queryKey: getGetareacodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getareacode.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGetareacode<
  TData = Extract<Awaited<ReturnType<typeof client.getareacode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getareacode.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getareacode.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetareacodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getareacode.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetareacodeQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
