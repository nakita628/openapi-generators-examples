import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getGetemailinfoKey() {
  return ['getemailinfo'] as const
}

export function getGetemailinfoQueryKey(options: Parameters<typeof client.getemailinfo.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getemailinfo', '/getemailinfo', keyArgs] as const
}

export function getGetemailinfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getemailinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getemailinfo.get>>['error'], null>,
>(options: Parameters<typeof client.getemailinfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getemailinfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetemailinfoQueryKey>
  >({
    queryKey: getGetemailinfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getemailinfo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGetemailinfo<
  TData = Extract<Awaited<ReturnType<typeof client.getemailinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getemailinfo.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getemailinfo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetemailinfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getemailinfo.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetemailinfoQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
