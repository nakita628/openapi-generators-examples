import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getBng2latlongKey() {
  return ['bng2latlong'] as const
}

export function getBng2latlongEastingNorthingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bng2latlong>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bng2latlong>>[0]>,
) {
  return [
    'bng2latlong',
    '/bng2latlong/{easting}/{northing}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBng2latlongEastingNorthingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bng2latlong>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bng2latlong>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>[0],
) {
  return {
    queryKey: computed(() => getBng2latlongEastingNorthingQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bng2latlong(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBng2latlongEastingNorthing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bng2latlong>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.bng2latlong>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBng2latlongEastingNorthingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.bng2latlong>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBng2latlongEastingNorthingQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bng2latlong(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
