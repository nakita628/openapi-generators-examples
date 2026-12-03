import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiBusinessItemIdQueryKey(
  params: Parameters<typeof client.api.BusinessItem>[0],
) {
  return ['api', '/api/BusinessItem/{id}', params] as const
}

export function getApiBusinessItemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.BusinessItem>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.BusinessItem>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.BusinessItem>[0],
  options?: Parameters<ReturnType<typeof client.api.BusinessItem>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.BusinessItem>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBusinessItemIdQueryKey>
  >({
    queryKey: getApiBusinessItemIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .BusinessItem(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiBusinessItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.BusinessItem>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.BusinessItem>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.BusinessItem>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.BusinessItem>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiBusinessItemIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.BusinessItem>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBusinessItemIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiGovernmentOrganisationQueryKey() {
  return ['api', '/api/GovernmentOrganisation'] as const
}

export function getApiGovernmentOrganisationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.GovernmentOrganisation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.GovernmentOrganisation.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.GovernmentOrganisation.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.GovernmentOrganisation.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiGovernmentOrganisationQueryKey>
  >({
    queryKey: getApiGovernmentOrganisationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.GovernmentOrganisation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiGovernmentOrganisation<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.GovernmentOrganisation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.GovernmentOrganisation.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.GovernmentOrganisation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiGovernmentOrganisationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.GovernmentOrganisation.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiGovernmentOrganisationQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiSeriesMembershipQueryKey() {
  return ['api', '/api/SeriesMembership'] as const
}

export function getApiSeriesMembershipQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.SeriesMembership.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.SeriesMembership.get>>['error'], null>,
>(options?: Parameters<typeof client.api.SeriesMembership.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.SeriesMembership.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSeriesMembershipQueryKey>
  >({
    queryKey: getApiSeriesMembershipQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.SeriesMembership.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiSeriesMembership<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.SeriesMembership.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.SeriesMembership.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.SeriesMembership.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSeriesMembershipQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.SeriesMembership.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSeriesMembershipQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiTreatyQueryKey(options?: Parameters<typeof client.api.Treaty.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Treaty', keyArgs] as const
}

export function getApiTreatyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.Treaty.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Treaty.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Treaty.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Treaty.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTreatyQueryKey>
  >({
    queryKey: getApiTreatyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Treaty.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTreaty<
  TData = Extract<Awaited<ReturnType<typeof client.api.Treaty.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Treaty.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.Treaty.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiTreatyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Treaty.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTreatyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiTreatyIdQueryKey(params: Parameters<typeof client.api.Treaty>[0]) {
  return ['api', '/api/Treaty/{id}', params] as const
}

export function getApiTreatyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Treaty>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Treaty>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.Treaty>[0],
  options?: Parameters<ReturnType<typeof client.api.Treaty>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Treaty>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTreatyIdQueryKey>
  >({
    queryKey: getApiTreatyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Treaty(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTreatyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Treaty>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Treaty>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.Treaty>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Treaty>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTreatyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Treaty>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTreatyIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiTreatyIdBusinessItemsQueryKey(
  params: Parameters<typeof client.api.Treaty>[0],
) {
  return ['api', '/api/Treaty/{id}/BusinessItems', params] as const
}

export function getApiTreatyIdBusinessItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Treaty>['BusinessItems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Treaty>['BusinessItems']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Treaty>[0],
  options?: Parameters<ReturnType<typeof client.api.Treaty>['BusinessItems']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Treaty>['BusinessItems']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTreatyIdBusinessItemsQueryKey>
  >({
    queryKey: getApiTreatyIdBusinessItemsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Treaty(params)
        .BusinessItems.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTreatyIdBusinessItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Treaty>['BusinessItems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Treaty>['BusinessItems']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Treaty>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Treaty>['BusinessItems']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTreatyIdBusinessItemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Treaty>['BusinessItems']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTreatyIdBusinessItemsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
