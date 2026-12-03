import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getGetweatherzipcodeKey() {
  return ['getweatherzipcode'] as const
}

export function getGetweatherzipcodeQueryKey(
  options: Parameters<typeof client.getweatherzipcode.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getweatherzipcode', '/getweatherzipcode', keyArgs] as const
}

export function getGetweatherzipcodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.getweatherzipcode.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getweatherzipcode.get>>['error'], null>,
>(options: Parameters<typeof client.getweatherzipcode.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getweatherzipcode.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetweatherzipcodeQueryKey>
  >({
    queryKey: getGetweatherzipcodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getweatherzipcode.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetweatherzipcode<
  TData = Extract<
    Awaited<ReturnType<typeof client.getweatherzipcode.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getweatherzipcode.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.getweatherzipcode.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGetweatherzipcodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getweatherzipcode.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetweatherzipcodeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
