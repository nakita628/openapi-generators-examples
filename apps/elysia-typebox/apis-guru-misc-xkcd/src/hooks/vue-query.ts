import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getInfo0JsonKey() {
  return ['info.0.json'] as const
}

export function getComicIdKey() {
  return ['{comicId}'] as const
}

export function getInfo0JsonQueryKey() {
  return ['info.0.json', '/info.0.json'] as const
}

export function getInfo0JsonQueryOptions(
  options?: Parameters<(typeof client)['info.0.json']['get']>[0],
) {
  return {
    queryKey: getInfo0JsonQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['info.0.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInfo0Json<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['info.0.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['info.0.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['info.0.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['info.0.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInfo0JsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['info.0.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInfo0JsonQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['info.0.json'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getComicIdInfo0JsonQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{comicId}', '/{comicId}/info.0.json', toValue(params)] as const
}

export function getComicIdInfo0JsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['info.0.json']['get']>[0],
) {
  return {
    queryKey: computed(() => getComicIdInfo0JsonQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))['info.0.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useComicIdInfo0Json<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['info.0.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['info.0.json']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['info.0.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['info.0.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getComicIdInfo0JsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['info.0.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getComicIdInfo0JsonQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))['info.0.json'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
