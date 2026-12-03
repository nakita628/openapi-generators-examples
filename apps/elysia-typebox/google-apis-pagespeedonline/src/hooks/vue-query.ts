import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getPagespeedonlineKey() {
  return ['pagespeedonline'] as const
}

export function getPagespeedonlineV5RunPagespeedQueryKey(
  options: Parameters<typeof client.pagespeedonline.v5.runPagespeed.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pagespeedonline', '/pagespeedonline/v5/runPagespeed', keyArgs] as const
}

export function getPagespeedonlineV5RunPagespeedQueryOptions(
  options: Parameters<typeof client.pagespeedonline.v5.runPagespeed.get>[0],
) {
  return {
    queryKey: getPagespeedonlineV5RunPagespeedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pagespeedonline.v5.runPagespeed.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePagespeedonlineV5RunPagespeed<
  TData = Extract<
    Awaited<ReturnType<typeof client.pagespeedonline.v5.runPagespeed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pagespeedonline.v5.runPagespeed.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.pagespeedonline.v5.runPagespeed.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.pagespeedonline.v5.runPagespeed.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPagespeedonlineV5RunPagespeedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pagespeedonline.v5.runPagespeed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPagespeedonlineV5RunPagespeedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pagespeedonline.v5.runPagespeed.get({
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
