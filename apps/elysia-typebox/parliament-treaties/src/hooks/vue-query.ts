import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiBusinessItemIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.BusinessItem>[0]>,
) {
  return ['api', '/api/BusinessItem/{id}', toValue(params)] as const
}

export function getApiBusinessItemIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.BusinessItem>[0]>,
  options?: Parameters<ReturnType<typeof client.api.BusinessItem>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiBusinessItemIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .BusinessItem(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiBusinessItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.BusinessItem>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.BusinessItem>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.BusinessItem>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.BusinessItem>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.BusinessItem>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiBusinessItemIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.BusinessItem>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBusinessItemIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .BusinessItem(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiGovernmentOrganisationQueryKey() {
  return ['api', '/api/GovernmentOrganisation'] as const
}

export function getApiGovernmentOrganisationQueryOptions(
  options?: Parameters<typeof client.api.GovernmentOrganisation.get>[0],
) {
  return {
    queryKey: getApiGovernmentOrganisationQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.GovernmentOrganisation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiGovernmentOrganisation<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.GovernmentOrganisation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.GovernmentOrganisation.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.GovernmentOrganisation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.GovernmentOrganisation.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiGovernmentOrganisationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.GovernmentOrganisation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiGovernmentOrganisationQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.GovernmentOrganisation.get({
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

export function getApiSeriesMembershipQueryKey() {
  return ['api', '/api/SeriesMembership'] as const
}

export function getApiSeriesMembershipQueryOptions(
  options?: Parameters<typeof client.api.SeriesMembership.get>[0],
) {
  return {
    queryKey: getApiSeriesMembershipQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.SeriesMembership.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiSeriesMembership<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.SeriesMembership.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.SeriesMembership.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.SeriesMembership.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.SeriesMembership.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSeriesMembershipQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.SeriesMembership.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiSeriesMembershipQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.SeriesMembership.get({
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

export function getApiTreatyQueryKey(options?: Parameters<typeof client.api.Treaty.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Treaty', keyArgs] as const
}

export function getApiTreatyQueryOptions(options?: Parameters<typeof client.api.Treaty.get>[0]) {
  return {
    queryKey: getApiTreatyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.Treaty.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTreaty<
  TData = Extract<Awaited<ReturnType<typeof client.api.Treaty.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Treaty.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.Treaty.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.Treaty.get>>, { error: null }>['data'],
          ReturnType<typeof getApiTreatyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Treaty.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTreatyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.Treaty.get({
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

export function getApiTreatyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Treaty>[0]>,
) {
  return ['api', '/api/Treaty/{id}', toValue(params)] as const
}

export function getApiTreatyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Treaty>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Treaty>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTreatyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Treaty(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTreatyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Treaty>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Treaty>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Treaty>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Treaty>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Treaty>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTreatyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Treaty>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTreatyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Treaty(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiTreatyIdBusinessItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Treaty>[0]>,
) {
  return ['api', '/api/Treaty/{id}/BusinessItems', toValue(params)] as const
}

export function getApiTreatyIdBusinessItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Treaty>[0]>,
  options?: Parameters<ReturnType<typeof client.api.Treaty>['BusinessItems']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTreatyIdBusinessItemsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .Treaty(toValue(params))
        .BusinessItems.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTreatyIdBusinessItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Treaty>['BusinessItems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Treaty>['BusinessItems']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.Treaty>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Treaty>['BusinessItems']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Treaty>['BusinessItems']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTreatyIdBusinessItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Treaty>['BusinessItems']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTreatyIdBusinessItemsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .Treaty(toValue(params))
          .BusinessItems.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
