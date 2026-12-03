import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getCharityOrgKey() {
  return ['charity_org'] as const
}

export function getCharityOrgQueryKey(options: Parameters<typeof client.charity_org.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['charity_org', '/charity_org', keyArgs] as const
}

export function getCharityOrgQueryOptions(options: Parameters<typeof client.charity_org.get>[0]) {
  return {
    queryKey: getCharityOrgQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.charity_org.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCharityOrg<
  TData = Extract<Awaited<ReturnType<typeof client.charity_org.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.charity_org.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.charity_org.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.charity_org.get>>, { error: null }>['data'],
          ReturnType<typeof getCharityOrgQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.charity_org.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCharityOrgQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.charity_org.get({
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

export function getCharityOrgCharityOrgIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.charity_org>[0]>,
) {
  return ['charity_org', '/charity_org/{charity_org_id}', toValue(params)] as const
}

export function getCharityOrgCharityOrgIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.charity_org>[0]>,
  options: Parameters<ReturnType<typeof client.charity_org>['get']>[0],
) {
  return {
    queryKey: computed(() => getCharityOrgCharityOrgIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .charity_org(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCharityOrgCharityOrgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.charity_org>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.charity_org>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.charity_org>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.charity_org>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.charity_org>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCharityOrgCharityOrgIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.charity_org>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCharityOrgCharityOrgIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .charity_org(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
