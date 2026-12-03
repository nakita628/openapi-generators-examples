import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getGetzipcodeinfoKey() {
  return ['getzipcodeinfo'] as const
}

export function getGetzipcodeinfoQueryKey(
  options: Parameters<typeof client.getzipcodeinfo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getzipcodeinfo', '/getzipcodeinfo', keyArgs] as const
}

export function getGetzipcodeinfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getzipcodeinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getzipcodeinfo.get>>['error'], null>,
>(options: Parameters<typeof client.getzipcodeinfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getzipcodeinfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetzipcodeinfoQueryKey>
  >({
    queryKey: getGetzipcodeinfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getzipcodeinfo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetzipcodeinfo<
  TData = Extract<Awaited<ReturnType<typeof client.getzipcodeinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getzipcodeinfo.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.getzipcodeinfo.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGetzipcodeinfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getzipcodeinfo.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetzipcodeinfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
