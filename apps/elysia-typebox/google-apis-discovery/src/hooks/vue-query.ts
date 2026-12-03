import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getApisQueryKey(options?: Parameters<typeof client.apis.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis', keyArgs] as const
}

export function getApisQueryOptions(options?: Parameters<typeof client.apis.get>[0]) {
  return {
    queryKey: getApisQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApis<
  TData = Extract<Awaited<ReturnType<typeof client.apis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.apis.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.apis.get>>, { error: null }>['data'],
          ReturnType<typeof getApisQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.get({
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

export function getApisApiVersionRestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>>[0]>,
) {
  return ['apis', '/apis/{api}/{version}/rest', toValue(params), toValue(params2)] as const
}

export function getApisApiVersionRestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apis>>['rest']['get']>[0],
) {
  return {
    queryKey: computed(() => getApisApiVersionRestQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apis(toValue(params))(toValue(params2))
        .rest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisApiVersionRest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>>['rest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>>['rest']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apis>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>>['rest']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>>['rest']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisApiVersionRestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apis>>['rest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisApiVersionRestQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apis(toValue(params))(toValue(params2))
          .rest.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
