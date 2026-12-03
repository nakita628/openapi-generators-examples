import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getMagneticFieldKey() {
  return ['magnetic_field'] as const
}

export function getMagneticFieldQueryKey(options: Parameters<typeof client.magnetic_field.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['magnetic_field', '/magnetic_field', keyArgs] as const
}

export function getMagneticFieldQueryOptions(
  options: Parameters<typeof client.magnetic_field.get>[0],
) {
  return {
    queryKey: getMagneticFieldQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.magnetic_field.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMagneticField<
  TData = Extract<Awaited<ReturnType<typeof client.magnetic_field.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.magnetic_field.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.magnetic_field.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.magnetic_field.get>>, { error: null }>['data'],
          ReturnType<typeof getMagneticFieldQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.magnetic_field.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMagneticFieldQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.magnetic_field.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
