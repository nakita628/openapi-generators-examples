import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getGetglobalnumberinfoQueryOptions(
  options: Parameters<typeof client.getglobalnumberinfo.get>[0],
) {
  return {
    queryKey: getGetglobalnumberinfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getglobalnumberinfo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetglobalnumberinfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.getglobalnumberinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getglobalnumberinfo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.getglobalnumberinfo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.getglobalnumberinfo.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetglobalnumberinfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getglobalnumberinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetglobalnumberinfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getglobalnumberinfo.get({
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
