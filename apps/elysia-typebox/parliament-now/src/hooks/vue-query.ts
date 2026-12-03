import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiMessageMessageAnnunciatorCurrentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Message.message>[0]>,
) {
  return ['api', '/api/Message/message/{annunciator}/current', toValue(params)] as const
}

export function getApiMessageMessageAnnunciatorCurrentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Message.message>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Message.message>['current']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMessageMessageAnnunciatorCurrentQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Message.message(toValue(params)).current.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiMessageMessageAnnunciatorCurrent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Message.message>['current']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Message.message>['current']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Message.message>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Message.message>['current']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Message.message>['current']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMessageMessageAnnunciatorCurrentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Message.message>['current']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiMessageMessageAnnunciatorCurrentQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Message.message(toValue(params)).current.get({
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

export function getApiMessageMessageAnnunciatorDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Message.message>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.Message.message>>[0]>,
) {
  return [
    'api',
    '/api/Message/message/{annunciator}/{date}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiMessageMessageAnnunciatorDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Message.message>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.Message.message>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.Message.message>>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMessageMessageAnnunciatorDateQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Message.message(toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiMessageMessageAnnunciatorDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Message.message>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Message.message>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Message.message>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.Message.message>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Message.message>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Message.message>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMessageMessageAnnunciatorDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.Message.message>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiMessageMessageAnnunciatorDateQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Message.message(toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
