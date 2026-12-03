import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getHelloKey() {
  return ['hello'] as const
}

export function getHelloQueryKey(options: Parameters<typeof client.hello.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hello', '/hello', keyArgs] as const
}

export function getHelloQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hello.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hello.get>>['error'], null>,
>(options: Parameters<typeof client.hello.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hello.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHelloQueryKey>
  >({
    queryKey: getHelloQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hello.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectHello<
  TData = Extract<Awaited<ReturnType<typeof client.hello.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hello.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hello.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHelloQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hello.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getHelloQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
