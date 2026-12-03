import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getGetglobalnumberinfoKey() {
  return ['getglobalnumberinfo'] as const
}

export function getGetglobalnumberinfoQueryKey(
  options: Parameters<typeof client.getglobalnumberinfo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getglobalnumberinfo', '/getglobalnumberinfo', keyArgs] as const
}

export function getGetglobalnumberinfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.getglobalnumberinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getglobalnumberinfo.get>>['error'], null>,
>(options: Parameters<typeof client.getglobalnumberinfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getglobalnumberinfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetglobalnumberinfoQueryKey>
  >({
    queryKey: getGetglobalnumberinfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getglobalnumberinfo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGetglobalnumberinfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.getglobalnumberinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getglobalnumberinfo.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.getglobalnumberinfo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGetglobalnumberinfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getglobalnumberinfo.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetglobalnumberinfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
