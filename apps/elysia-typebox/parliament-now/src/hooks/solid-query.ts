import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiMessageMessageAnnunciatorCurrentQueryKey(
  params: Parameters<typeof client.api.Message.message>[0],
) {
  return ['api', '/api/Message/message/{annunciator}/current', params] as const
}

export function getApiMessageMessageAnnunciatorCurrentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Message.message>['current']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Message.message>['current']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Message.message>[0],
  options?: Parameters<ReturnType<typeof client.api.Message.message>['current']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Message.message>['current']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMessageMessageAnnunciatorCurrentQueryKey>
  >({
    queryKey: getApiMessageMessageAnnunciatorCurrentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Message.message(params).current.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiMessageMessageAnnunciatorCurrent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Message.message>['current']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Message.message>['current']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Message.message>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Message.message>['current']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMessageMessageAnnunciatorCurrentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Message.message>['current']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMessageMessageAnnunciatorCurrentQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiMessageMessageAnnunciatorDateQueryKey(
  params: Parameters<typeof client.api.Message.message>[0],
  params2: Parameters<ReturnType<typeof client.api.Message.message>>[0],
) {
  return ['api', '/api/Message/message/{annunciator}/{date}', params, params2] as const
}

export function getApiMessageMessageAnnunciatorDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Message.message>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Message.message>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Message.message>[0],
  params2: Parameters<ReturnType<typeof client.api.Message.message>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.Message.message>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Message.message>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMessageMessageAnnunciatorDateQueryKey>
  >({
    queryKey: getApiMessageMessageAnnunciatorDateQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Message.message(params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiMessageMessageAnnunciatorDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Message.message>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Message.message>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Message.message>[0],
  params2: () => Parameters<ReturnType<typeof client.api.Message.message>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Message.message>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiMessageMessageAnnunciatorDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.Message.message>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiMessageMessageAnnunciatorDateQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
