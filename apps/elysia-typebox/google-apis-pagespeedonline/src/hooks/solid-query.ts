import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPagespeedonlineV5RunPagespeedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.pagespeedonline.v5.runPagespeed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pagespeedonline.v5.runPagespeed.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.pagespeedonline.v5.runPagespeed.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.pagespeedonline.v5.runPagespeed.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPagespeedonlineV5RunPagespeedQueryKey>
  >({
    queryKey: getPagespeedonlineV5RunPagespeedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pagespeedonline.v5.runPagespeed.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPagespeedonlineV5RunPagespeed<
  TData = Extract<
    Awaited<ReturnType<typeof client.pagespeedonline.v5.runPagespeed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.pagespeedonline.v5.runPagespeed.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.pagespeedonline.v5.runPagespeed.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPagespeedonlineV5RunPagespeedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.pagespeedonline.v5.runPagespeed.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPagespeedonlineV5RunPagespeedQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}
