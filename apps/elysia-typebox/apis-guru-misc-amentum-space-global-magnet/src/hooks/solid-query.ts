import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getMagneticFieldKey() {
  return ['magnetic_field'] as const
}

export function getMagneticFieldQueryKey(options: Parameters<typeof client.magnetic_field.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['magnetic_field', '/magnetic_field', keyArgs] as const
}

export function getMagneticFieldQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.magnetic_field.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.magnetic_field.get>>['error'], null>,
>(options: Parameters<typeof client.magnetic_field.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.magnetic_field.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMagneticFieldQueryKey>
  >({
    queryKey: getMagneticFieldQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.magnetic_field.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMagneticField<
  TData = Extract<Awaited<ReturnType<typeof client.magnetic_field.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.magnetic_field.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.magnetic_field.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMagneticFieldQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.magnetic_field.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMagneticFieldQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
