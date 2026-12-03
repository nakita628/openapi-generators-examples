import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function getInfo0JsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['info.0.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['info.0.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['info.0.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['info.0.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfo0JsonQueryKey>
  >({
    queryKey: getInfo0JsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['info.0.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInfo0Json<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['info.0.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['info.0.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['info.0.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInfo0JsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['info.0.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInfo0JsonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getComicIdInfo0JsonQueryKey(params: Parameters<typeof client>[0]) {
  return ['{comicId}', '/{comicId}/info.0.json', params] as const
}

export function getComicIdInfo0JsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['info.0.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['info.0.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['info.0.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['info.0.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getComicIdInfo0JsonQueryKey>
  >({
    queryKey: getComicIdInfo0JsonQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)['info.0.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createComicIdInfo0Json<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['info.0.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['info.0.json']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['info.0.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getComicIdInfo0JsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['info.0.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getComicIdInfo0JsonQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
