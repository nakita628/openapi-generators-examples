import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createHello<
  TData = Extract<Awaited<ReturnType<typeof client.hello.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hello.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.hello.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHelloQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hello.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getHelloQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
