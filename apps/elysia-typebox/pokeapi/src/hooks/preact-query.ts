import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV2MetaIndexQueryKey() {
  return ['api', '/api/v2/meta/'] as const
}

export function getApiV2MetaIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.meta.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.meta.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.meta.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.meta.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2MetaIndexQueryKey>
  >({
    queryKey: getApiV2MetaIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.meta.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2MetaIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.meta.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.meta.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.meta.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MetaIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.meta.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2MetaIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2MetaIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.meta.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.meta.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.meta.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MetaIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.meta.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2MetaIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2AbilityIndexQueryKey(
  options?: Parameters<typeof client.api.v2.ability.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/ability/', keyArgs] as const
}

export function getApiV2AbilityIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.ability.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ability.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.ability.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.ability.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AbilityIndexQueryKey>
  >({
    queryKey: getApiV2AbilityIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.ability.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AbilityIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.ability.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ability.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.ability.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AbilityIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.ability.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2AbilityIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2AbilityIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.ability.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ability.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.ability.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AbilityIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.ability.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2AbilityIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2AbilityIdIndexQueryKey(
  params: Parameters<typeof client.api.v2.ability>[0],
) {
  return ['api', '/api/v2/ability/{id}/', params] as const
}

export function getApiV2AbilityIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ability>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ability>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ability>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.ability>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ability>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AbilityIdIndexQueryKey>
  >({
    queryKey: getApiV2AbilityIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .ability(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AbilityIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ability>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ability>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ability>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.ability>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AbilityIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.ability>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AbilityIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AbilityIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ability>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ability>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ability>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.ability>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AbilityIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.ability>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AbilityIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2BerryIndexQueryKey(
  options?: Parameters<typeof client.api.v2.berry.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/berry/', keyArgs] as const
}

export function getApiV2BerryIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.berry.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.berry.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.berry.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.berry.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2BerryIndexQueryKey>
  >({
    queryKey: getApiV2BerryIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.berry.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2BerryIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.berry.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.berry.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.berry.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BerryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.berry.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2BerryIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2BerryIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.berry.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.berry.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.berry.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BerryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.berry.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2BerryIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2BerryIdIndexQueryKey(params: Parameters<typeof client.api.v2.berry>[0]) {
  return ['api', '/api/v2/berry/{id}/', params] as const
}

export function getApiV2BerryIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.berry>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.berry>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.berry>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.berry>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.berry>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2BerryIdIndexQueryKey>
  >({
    queryKey: getApiV2BerryIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .berry(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2BerryIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.berry>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.berry>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.berry>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.berry>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BerryIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.berry>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2BerryIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2BerryIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.berry>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.berry>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.berry>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.berry>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BerryIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.berry>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2BerryIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2BerryFirmnessIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['berry-firmness']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/berry-firmness/', keyArgs] as const
}

export function getApiV2BerryFirmnessIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['berry-firmness']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['berry-firmness']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['berry-firmness']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['berry-firmness']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2BerryFirmnessIndexQueryKey>
  >({
    queryKey: getApiV2BerryFirmnessIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['berry-firmness'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2BerryFirmnessIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['berry-firmness']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['berry-firmness']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['berry-firmness']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BerryFirmnessIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['berry-firmness']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2BerryFirmnessIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2BerryFirmnessIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['berry-firmness']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['berry-firmness']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['berry-firmness']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BerryFirmnessIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['berry-firmness']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2BerryFirmnessIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2BerryFirmnessIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['berry-firmness']>[0],
) {
  return ['api', '/api/v2/berry-firmness/{id}/', params] as const
}

export function getApiV2BerryFirmnessIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-firmness']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-firmness']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['berry-firmness']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['berry-firmness']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-firmness']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2BerryFirmnessIdIndexQueryKey>
  >({
    queryKey: getApiV2BerryFirmnessIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['berry-firmness'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2BerryFirmnessIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-firmness']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-firmness']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['berry-firmness']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-firmness']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BerryFirmnessIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['berry-firmness']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2BerryFirmnessIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2BerryFirmnessIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-firmness']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-firmness']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['berry-firmness']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-firmness']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BerryFirmnessIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['berry-firmness']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2BerryFirmnessIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2BerryFlavorIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['berry-flavor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/berry-flavor/', keyArgs] as const
}

export function getApiV2BerryFlavorIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['berry-flavor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['berry-flavor']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['berry-flavor']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['berry-flavor']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2BerryFlavorIndexQueryKey>
  >({
    queryKey: getApiV2BerryFlavorIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['berry-flavor'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2BerryFlavorIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['berry-flavor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['berry-flavor']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['berry-flavor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BerryFlavorIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['berry-flavor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2BerryFlavorIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2BerryFlavorIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['berry-flavor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['berry-flavor']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['berry-flavor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BerryFlavorIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['berry-flavor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2BerryFlavorIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2BerryFlavorIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['berry-flavor']>[0],
) {
  return ['api', '/api/v2/berry-flavor/{id}/', params] as const
}

export function getApiV2BerryFlavorIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-flavor']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-flavor']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['berry-flavor']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['berry-flavor']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-flavor']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2BerryFlavorIdIndexQueryKey>
  >({
    queryKey: getApiV2BerryFlavorIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['berry-flavor'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2BerryFlavorIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-flavor']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-flavor']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['berry-flavor']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-flavor']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BerryFlavorIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['berry-flavor']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2BerryFlavorIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2BerryFlavorIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-flavor']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-flavor']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['berry-flavor']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-flavor']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BerryFlavorIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['berry-flavor']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2BerryFlavorIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2CharacteristicIndexQueryKey(
  options?: Parameters<typeof client.api.v2.characteristic.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/characteristic/', keyArgs] as const
}

export function getApiV2CharacteristicIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.characteristic.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.characteristic.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.characteristic.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.characteristic.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2CharacteristicIndexQueryKey>
  >({
    queryKey: getApiV2CharacteristicIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.characteristic.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2CharacteristicIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.characteristic.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.characteristic.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.characteristic.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2CharacteristicIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.characteristic.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2CharacteristicIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2CharacteristicIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.characteristic.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.characteristic.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.characteristic.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2CharacteristicIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.characteristic.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2CharacteristicIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2CharacteristicIdIndexQueryKey(
  params: Parameters<typeof client.api.v2.characteristic>[0],
) {
  return ['api', '/api/v2/characteristic/{id}/', params] as const
}

export function getApiV2CharacteristicIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.characteristic>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.characteristic>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.characteristic>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.characteristic>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.characteristic>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2CharacteristicIdIndexQueryKey>
  >({
    queryKey: getApiV2CharacteristicIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .characteristic(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2CharacteristicIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.characteristic>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.characteristic>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.characteristic>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.characteristic>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2CharacteristicIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.characteristic>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2CharacteristicIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2CharacteristicIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.characteristic>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.characteristic>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.characteristic>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.characteristic>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2CharacteristicIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.characteristic>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2CharacteristicIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2ContestTypeIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['contest-type']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/contest-type/', keyArgs] as const
}

export function getApiV2ContestTypeIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['contest-type']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['contest-type']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['contest-type']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['contest-type']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ContestTypeIndexQueryKey>
  >({
    queryKey: getApiV2ContestTypeIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['contest-type'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ContestTypeIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['contest-type']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['contest-type']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['contest-type']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContestTypeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['contest-type']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ContestTypeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2ContestTypeIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['contest-type']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['contest-type']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['contest-type']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContestTypeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['contest-type']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ContestTypeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2ContestTypeIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['contest-type']>[0],
) {
  return ['api', '/api/v2/contest-type/{id}/', params] as const
}

export function getApiV2ContestTypeIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-type']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['contest-type']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['contest-type']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-type']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ContestTypeIdIndexQueryKey>
  >({
    queryKey: getApiV2ContestTypeIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['contest-type'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ContestTypeIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-type']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['contest-type']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-type']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContestTypeIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['contest-type']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ContestTypeIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ContestTypeIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-type']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['contest-type']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-type']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContestTypeIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['contest-type']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ContestTypeIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2ContestEffectIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['contest-effect']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/contest-effect/', keyArgs] as const
}

export function getApiV2ContestEffectIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['contest-effect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['contest-effect']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['contest-effect']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['contest-effect']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ContestEffectIndexQueryKey>
  >({
    queryKey: getApiV2ContestEffectIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['contest-effect'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ContestEffectIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['contest-effect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['contest-effect']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['contest-effect']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContestEffectIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['contest-effect']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ContestEffectIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2ContestEffectIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['contest-effect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['contest-effect']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['contest-effect']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContestEffectIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['contest-effect']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ContestEffectIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2ContestEffectIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['contest-effect']>[0],
) {
  return ['api', '/api/v2/contest-effect/{id}/', params] as const
}

export function getApiV2ContestEffectIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-effect']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-effect']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['contest-effect']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['contest-effect']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-effect']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ContestEffectIdIndexQueryKey>
  >({
    queryKey: getApiV2ContestEffectIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['contest-effect'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ContestEffectIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-effect']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-effect']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['contest-effect']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-effect']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContestEffectIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['contest-effect']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ContestEffectIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ContestEffectIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-effect']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-effect']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['contest-effect']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-effect']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContestEffectIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['contest-effect']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ContestEffectIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2EggGroupIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['egg-group']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/egg-group/', keyArgs] as const
}

export function getApiV2EggGroupIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['egg-group']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v2)['egg-group']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.api.v2)['egg-group']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['egg-group']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2EggGroupIndexQueryKey>
  >({
    queryKey: getApiV2EggGroupIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['egg-group'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2EggGroupIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['egg-group']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v2)['egg-group']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['egg-group']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EggGroupIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['egg-group']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2EggGroupIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2EggGroupIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['egg-group']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v2)['egg-group']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['egg-group']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EggGroupIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['egg-group']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2EggGroupIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2EggGroupIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['egg-group']>[0],
) {
  return ['api', '/api/v2/egg-group/{id}/', params] as const
}

export function getApiV2EggGroupIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['egg-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['egg-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['egg-group']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['egg-group']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['egg-group']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2EggGroupIdIndexQueryKey>
  >({
    queryKey: getApiV2EggGroupIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['egg-group'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2EggGroupIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['egg-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['egg-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['egg-group']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['egg-group']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EggGroupIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['egg-group']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2EggGroupIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2EggGroupIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['egg-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['egg-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['egg-group']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['egg-group']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EggGroupIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['egg-group']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2EggGroupIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2EncounterMethodIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['encounter-method']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/encounter-method/', keyArgs] as const
}

export function getApiV2EncounterMethodIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['encounter-method']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['encounter-method']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['encounter-method']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['encounter-method']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2EncounterMethodIndexQueryKey>
  >({
    queryKey: getApiV2EncounterMethodIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['encounter-method'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2EncounterMethodIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['encounter-method']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['encounter-method']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['encounter-method']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EncounterMethodIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['encounter-method']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2EncounterMethodIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2EncounterMethodIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['encounter-method']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['encounter-method']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['encounter-method']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EncounterMethodIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['encounter-method']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2EncounterMethodIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2EncounterMethodIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['encounter-method']>[0],
) {
  return ['api', '/api/v2/encounter-method/{id}/', params] as const
}

export function getApiV2EncounterMethodIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-method']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-method']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['encounter-method']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['encounter-method']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-method']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2EncounterMethodIdIndexQueryKey>
  >({
    queryKey: getApiV2EncounterMethodIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['encounter-method'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2EncounterMethodIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-method']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-method']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['encounter-method']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-method']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EncounterMethodIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['encounter-method']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2EncounterMethodIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2EncounterMethodIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-method']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-method']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['encounter-method']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-method']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EncounterMethodIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['encounter-method']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2EncounterMethodIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2EncounterConditionIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['encounter-condition']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/encounter-condition/', keyArgs] as const
}

export function getApiV2EncounterConditionIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['encounter-condition']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['encounter-condition']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['encounter-condition']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['encounter-condition']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2EncounterConditionIndexQueryKey>
  >({
    queryKey: getApiV2EncounterConditionIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['encounter-condition'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2EncounterConditionIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['encounter-condition']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['encounter-condition']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['encounter-condition']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EncounterConditionIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['encounter-condition']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2EncounterConditionIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2EncounterConditionIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['encounter-condition']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['encounter-condition']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['encounter-condition']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EncounterConditionIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['encounter-condition']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2EncounterConditionIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2EncounterConditionIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['encounter-condition']>[0],
) {
  return ['api', '/api/v2/encounter-condition/{id}/', params] as const
}

export function getApiV2EncounterConditionIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['encounter-condition']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['encounter-condition']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2EncounterConditionIdIndexQueryKey>
  >({
    queryKey: getApiV2EncounterConditionIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['encounter-condition'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2EncounterConditionIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['encounter-condition']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EncounterConditionIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['encounter-condition']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2EncounterConditionIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2EncounterConditionIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['encounter-condition']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EncounterConditionIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['encounter-condition']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2EncounterConditionIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2EncounterConditionValueIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['encounter-condition-value']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/encounter-condition-value/', keyArgs] as const
}

export function getApiV2EncounterConditionValueIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['encounter-condition-value']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['encounter-condition-value']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['encounter-condition-value']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['encounter-condition-value']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2EncounterConditionValueIndexQueryKey>
  >({
    queryKey: getApiV2EncounterConditionValueIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['encounter-condition-value'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2EncounterConditionValueIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['encounter-condition-value']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['encounter-condition-value']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['encounter-condition-value']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EncounterConditionValueIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['encounter-condition-value']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2EncounterConditionValueIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2EncounterConditionValueIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['encounter-condition-value']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['encounter-condition-value']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['encounter-condition-value']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EncounterConditionValueIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['encounter-condition-value']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2EncounterConditionValueIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2EncounterConditionValueIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['encounter-condition-value']>[0],
) {
  return ['api', '/api/v2/encounter-condition-value/{id}/', params] as const
}

export function getApiV2EncounterConditionValueIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition-value']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition-value']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['encounter-condition-value']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['encounter-condition-value']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition-value']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2EncounterConditionValueIdIndexQueryKey>
  >({
    queryKey: getApiV2EncounterConditionValueIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['encounter-condition-value'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2EncounterConditionValueIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition-value']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition-value']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['encounter-condition-value']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition-value']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EncounterConditionValueIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['encounter-condition-value']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2EncounterConditionValueIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2EncounterConditionValueIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition-value']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition-value']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['encounter-condition-value']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition-value']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EncounterConditionValueIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['encounter-condition-value']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2EncounterConditionValueIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2EvolutionChainIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['evolution-chain']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/evolution-chain/', keyArgs] as const
}

export function getApiV2EvolutionChainIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['evolution-chain']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['evolution-chain']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['evolution-chain']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['evolution-chain']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2EvolutionChainIndexQueryKey>
  >({
    queryKey: getApiV2EvolutionChainIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['evolution-chain'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2EvolutionChainIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['evolution-chain']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['evolution-chain']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['evolution-chain']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EvolutionChainIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['evolution-chain']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2EvolutionChainIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2EvolutionChainIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['evolution-chain']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['evolution-chain']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['evolution-chain']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EvolutionChainIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['evolution-chain']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2EvolutionChainIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2EvolutionChainIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['evolution-chain']>[0],
) {
  return ['api', '/api/v2/evolution-chain/{id}/', params] as const
}

export function getApiV2EvolutionChainIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-chain']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-chain']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['evolution-chain']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['evolution-chain']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-chain']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2EvolutionChainIdIndexQueryKey>
  >({
    queryKey: getApiV2EvolutionChainIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['evolution-chain'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2EvolutionChainIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-chain']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-chain']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['evolution-chain']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-chain']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EvolutionChainIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['evolution-chain']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2EvolutionChainIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2EvolutionChainIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-chain']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-chain']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['evolution-chain']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-chain']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EvolutionChainIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['evolution-chain']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2EvolutionChainIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2EvolutionTriggerIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['evolution-trigger']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/evolution-trigger/', keyArgs] as const
}

export function getApiV2EvolutionTriggerIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['evolution-trigger']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['evolution-trigger']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['evolution-trigger']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['evolution-trigger']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2EvolutionTriggerIndexQueryKey>
  >({
    queryKey: getApiV2EvolutionTriggerIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['evolution-trigger'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2EvolutionTriggerIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['evolution-trigger']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['evolution-trigger']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['evolution-trigger']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EvolutionTriggerIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['evolution-trigger']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2EvolutionTriggerIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2EvolutionTriggerIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['evolution-trigger']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['evolution-trigger']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['evolution-trigger']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EvolutionTriggerIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['evolution-trigger']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2EvolutionTriggerIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2EvolutionTriggerIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['evolution-trigger']>[0],
) {
  return ['api', '/api/v2/evolution-trigger/{id}/', params] as const
}

export function getApiV2EvolutionTriggerIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-trigger']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-trigger']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['evolution-trigger']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['evolution-trigger']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-trigger']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2EvolutionTriggerIdIndexQueryKey>
  >({
    queryKey: getApiV2EvolutionTriggerIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['evolution-trigger'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2EvolutionTriggerIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-trigger']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-trigger']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['evolution-trigger']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-trigger']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EvolutionTriggerIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['evolution-trigger']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2EvolutionTriggerIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2EvolutionTriggerIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-trigger']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-trigger']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['evolution-trigger']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-trigger']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EvolutionTriggerIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['evolution-trigger']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2EvolutionTriggerIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2EvolutionVariableIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['evolution-variable']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/evolution-variable/', keyArgs] as const
}

export function getApiV2EvolutionVariableIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['evolution-variable']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['evolution-variable']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['evolution-variable']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['evolution-variable']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2EvolutionVariableIndexQueryKey>
  >({
    queryKey: getApiV2EvolutionVariableIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['evolution-variable'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2EvolutionVariableIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['evolution-variable']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['evolution-variable']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['evolution-variable']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EvolutionVariableIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['evolution-variable']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2EvolutionVariableIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2EvolutionVariableIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['evolution-variable']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['evolution-variable']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['evolution-variable']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EvolutionVariableIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['evolution-variable']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2EvolutionVariableIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2EvolutionVariableIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['evolution-variable']>[0],
) {
  return ['api', '/api/v2/evolution-variable/{id}/', params] as const
}

export function getApiV2EvolutionVariableIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-variable']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-variable']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['evolution-variable']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['evolution-variable']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-variable']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2EvolutionVariableIdIndexQueryKey>
  >({
    queryKey: getApiV2EvolutionVariableIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['evolution-variable'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2EvolutionVariableIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-variable']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-variable']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['evolution-variable']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-variable']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EvolutionVariableIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['evolution-variable']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2EvolutionVariableIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2EvolutionVariableIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-variable']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-variable']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['evolution-variable']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-variable']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2EvolutionVariableIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['evolution-variable']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2EvolutionVariableIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2GenerationIndexQueryKey(
  options?: Parameters<typeof client.api.v2.generation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/generation/', keyArgs] as const
}

export function getApiV2GenerationIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.generation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.generation.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.generation.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.generation.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2GenerationIndexQueryKey>
  >({
    queryKey: getApiV2GenerationIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.generation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2GenerationIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.generation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.generation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.generation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2GenerationIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.generation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2GenerationIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2GenerationIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.generation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.generation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.generation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2GenerationIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.generation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2GenerationIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2GenerationIdIndexQueryKey(
  params: Parameters<typeof client.api.v2.generation>[0],
) {
  return ['api', '/api/v2/generation/{id}/', params] as const
}

export function getApiV2GenerationIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.generation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.generation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.generation>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.generation>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.generation>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2GenerationIdIndexQueryKey>
  >({
    queryKey: getApiV2GenerationIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .generation(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2GenerationIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.generation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.generation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.generation>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.generation>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2GenerationIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.generation>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2GenerationIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2GenerationIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.generation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.generation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.generation>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.generation>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2GenerationIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.generation>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2GenerationIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2GenderIndexQueryKey(
  options?: Parameters<typeof client.api.v2.gender.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/gender/', keyArgs] as const
}

export function getApiV2GenderIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.gender.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.gender.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.gender.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.gender.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2GenderIndexQueryKey>
  >({
    queryKey: getApiV2GenderIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.gender.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2GenderIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.gender.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.gender.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.gender.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2GenderIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.gender.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2GenderIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2GenderIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.gender.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.gender.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.gender.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2GenderIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.gender.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2GenderIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2GenderIdIndexQueryKey(params: Parameters<typeof client.api.v2.gender>[0]) {
  return ['api', '/api/v2/gender/{id}/', params] as const
}

export function getApiV2GenderIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.gender>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.gender>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.gender>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.gender>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.gender>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2GenderIdIndexQueryKey>
  >({
    queryKey: getApiV2GenderIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .gender(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2GenderIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.gender>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.gender>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.gender>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.gender>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2GenderIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.gender>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2GenderIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2GenderIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.gender>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.gender>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.gender>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.gender>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2GenderIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.gender>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2GenderIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2GrowthRateIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['growth-rate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/growth-rate/', keyArgs] as const
}

export function getApiV2GrowthRateIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['growth-rate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['growth-rate']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['growth-rate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['growth-rate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2GrowthRateIndexQueryKey>
  >({
    queryKey: getApiV2GrowthRateIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['growth-rate'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2GrowthRateIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['growth-rate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['growth-rate']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['growth-rate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2GrowthRateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['growth-rate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2GrowthRateIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2GrowthRateIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['growth-rate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['growth-rate']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['growth-rate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2GrowthRateIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['growth-rate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2GrowthRateIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2GrowthRateIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['growth-rate']>[0],
) {
  return ['api', '/api/v2/growth-rate/{id}/', params] as const
}

export function getApiV2GrowthRateIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['growth-rate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['growth-rate']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['growth-rate']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['growth-rate']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['growth-rate']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2GrowthRateIdIndexQueryKey>
  >({
    queryKey: getApiV2GrowthRateIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['growth-rate'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2GrowthRateIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['growth-rate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['growth-rate']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['growth-rate']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['growth-rate']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2GrowthRateIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['growth-rate']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2GrowthRateIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2GrowthRateIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['growth-rate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['growth-rate']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['growth-rate']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['growth-rate']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2GrowthRateIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['growth-rate']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2GrowthRateIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2ItemIndexQueryKey(options?: Parameters<typeof client.api.v2.item.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/item/', keyArgs] as const
}

export function getApiV2ItemIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.item.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.item.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.item.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.item.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ItemIndexQueryKey>
  >({
    queryKey: getApiV2ItemIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.item.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ItemIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.item.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.item.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.item.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ItemIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.item.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ItemIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2ItemIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.item.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.item.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.item.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ItemIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.item.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ItemIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2ItemIdIndexQueryKey(params: Parameters<typeof client.api.v2.item>[0]) {
  return ['api', '/api/v2/item/{id}/', params] as const
}

export function getApiV2ItemIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.item>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.item>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.item>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.item>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.item>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ItemIdIndexQueryKey>
  >({
    queryKey: getApiV2ItemIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .item(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ItemIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.item>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.item>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.item>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.item>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ItemIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.item>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ItemIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2ItemIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.item>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.item>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.item>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.item>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ItemIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.item>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ItemIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2ItemCategoryIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['item-category']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/item-category/', keyArgs] as const
}

export function getApiV2ItemCategoryIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['item-category']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['item-category']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['item-category']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['item-category']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ItemCategoryIndexQueryKey>
  >({
    queryKey: getApiV2ItemCategoryIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['item-category'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ItemCategoryIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['item-category']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['item-category']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['item-category']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ItemCategoryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['item-category']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ItemCategoryIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2ItemCategoryIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['item-category']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['item-category']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['item-category']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ItemCategoryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['item-category']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ItemCategoryIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2ItemCategoryIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['item-category']>[0],
) {
  return ['api', '/api/v2/item-category/{id}/', params] as const
}

export function getApiV2ItemCategoryIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-category']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-category']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['item-category']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['item-category']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-category']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ItemCategoryIdIndexQueryKey>
  >({
    queryKey: getApiV2ItemCategoryIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['item-category'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ItemCategoryIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-category']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-category']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['item-category']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-category']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ItemCategoryIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['item-category']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ItemCategoryIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ItemCategoryIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-category']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-category']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['item-category']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-category']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ItemCategoryIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['item-category']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ItemCategoryIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2ItemAttributeIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['item-attribute']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/item-attribute/', keyArgs] as const
}

export function getApiV2ItemAttributeIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['item-attribute']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['item-attribute']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['item-attribute']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['item-attribute']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ItemAttributeIndexQueryKey>
  >({
    queryKey: getApiV2ItemAttributeIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['item-attribute'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ItemAttributeIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['item-attribute']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['item-attribute']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['item-attribute']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ItemAttributeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['item-attribute']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ItemAttributeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2ItemAttributeIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['item-attribute']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['item-attribute']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['item-attribute']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ItemAttributeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['item-attribute']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ItemAttributeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2ItemAttributeIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['item-attribute']>[0],
) {
  return ['api', '/api/v2/item-attribute/{id}/', params] as const
}

export function getApiV2ItemAttributeIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-attribute']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-attribute']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['item-attribute']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['item-attribute']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-attribute']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ItemAttributeIdIndexQueryKey>
  >({
    queryKey: getApiV2ItemAttributeIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['item-attribute'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ItemAttributeIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-attribute']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-attribute']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['item-attribute']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-attribute']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ItemAttributeIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['item-attribute']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ItemAttributeIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ItemAttributeIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-attribute']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-attribute']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['item-attribute']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-attribute']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ItemAttributeIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['item-attribute']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ItemAttributeIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2ItemFlingEffectIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['item-fling-effect']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/item-fling-effect/', keyArgs] as const
}

export function getApiV2ItemFlingEffectIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['item-fling-effect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['item-fling-effect']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['item-fling-effect']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['item-fling-effect']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ItemFlingEffectIndexQueryKey>
  >({
    queryKey: getApiV2ItemFlingEffectIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['item-fling-effect'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ItemFlingEffectIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['item-fling-effect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['item-fling-effect']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['item-fling-effect']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ItemFlingEffectIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['item-fling-effect']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ItemFlingEffectIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2ItemFlingEffectIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['item-fling-effect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['item-fling-effect']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['item-fling-effect']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ItemFlingEffectIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['item-fling-effect']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ItemFlingEffectIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2ItemFlingEffectIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['item-fling-effect']>[0],
) {
  return ['api', '/api/v2/item-fling-effect/{id}/', params] as const
}

export function getApiV2ItemFlingEffectIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-fling-effect']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-fling-effect']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['item-fling-effect']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['item-fling-effect']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-fling-effect']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ItemFlingEffectIdIndexQueryKey>
  >({
    queryKey: getApiV2ItemFlingEffectIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['item-fling-effect'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ItemFlingEffectIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-fling-effect']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-fling-effect']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['item-fling-effect']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-fling-effect']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ItemFlingEffectIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['item-fling-effect']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ItemFlingEffectIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ItemFlingEffectIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-fling-effect']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-fling-effect']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['item-fling-effect']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-fling-effect']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ItemFlingEffectIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['item-fling-effect']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ItemFlingEffectIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2ItemPocketIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['item-pocket']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/item-pocket/', keyArgs] as const
}

export function getApiV2ItemPocketIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['item-pocket']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['item-pocket']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['item-pocket']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['item-pocket']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ItemPocketIndexQueryKey>
  >({
    queryKey: getApiV2ItemPocketIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['item-pocket'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ItemPocketIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['item-pocket']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['item-pocket']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['item-pocket']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ItemPocketIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['item-pocket']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ItemPocketIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2ItemPocketIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['item-pocket']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['item-pocket']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['item-pocket']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ItemPocketIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['item-pocket']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ItemPocketIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2ItemPocketIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['item-pocket']>[0],
) {
  return ['api', '/api/v2/item-pocket/{id}/', params] as const
}

export function getApiV2ItemPocketIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-pocket']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-pocket']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['item-pocket']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['item-pocket']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-pocket']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ItemPocketIdIndexQueryKey>
  >({
    queryKey: getApiV2ItemPocketIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['item-pocket'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ItemPocketIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-pocket']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-pocket']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['item-pocket']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-pocket']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ItemPocketIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['item-pocket']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ItemPocketIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ItemPocketIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-pocket']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-pocket']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['item-pocket']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-pocket']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ItemPocketIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['item-pocket']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ItemPocketIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2CurrencyIndexQueryKey(
  options?: Parameters<typeof client.api.v2.currency.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/currency/', keyArgs] as const
}

export function getApiV2CurrencyIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.currency.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.currency.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.currency.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.currency.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2CurrencyIndexQueryKey>
  >({
    queryKey: getApiV2CurrencyIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.currency.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2CurrencyIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.currency.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.currency.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.currency.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2CurrencyIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.currency.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2CurrencyIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2CurrencyIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.currency.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.currency.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.currency.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2CurrencyIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.currency.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2CurrencyIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2CurrencyIdIndexQueryKey(
  params: Parameters<typeof client.api.v2.currency>[0],
) {
  return ['api', '/api/v2/currency/{id}/', params] as const
}

export function getApiV2CurrencyIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.currency>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.currency>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.currency>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.currency>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.currency>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2CurrencyIdIndexQueryKey>
  >({
    queryKey: getApiV2CurrencyIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .currency(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2CurrencyIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.currency>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.currency>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.currency>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.currency>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2CurrencyIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.currency>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2CurrencyIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2CurrencyIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.currency>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.currency>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.currency>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.currency>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2CurrencyIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.currency>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2CurrencyIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2LanguageIndexQueryKey(
  options?: Parameters<typeof client.api.v2.language.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/language/', keyArgs] as const
}

export function getApiV2LanguageIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.language.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.language.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.language.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.language.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2LanguageIndexQueryKey>
  >({
    queryKey: getApiV2LanguageIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.language.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2LanguageIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.language.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.language.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.language.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LanguageIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.language.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2LanguageIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2LanguageIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.language.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.language.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.language.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LanguageIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.language.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2LanguageIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2LanguageIdIndexQueryKey(
  params: Parameters<typeof client.api.v2.language>[0],
) {
  return ['api', '/api/v2/language/{id}/', params] as const
}

export function getApiV2LanguageIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.language>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.language>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.language>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.language>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.language>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2LanguageIdIndexQueryKey>
  >({
    queryKey: getApiV2LanguageIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .language(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2LanguageIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.language>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.language>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.language>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.language>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LanguageIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.language>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2LanguageIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2LanguageIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.language>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.language>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.language>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.language>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LanguageIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.language>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2LanguageIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2LocationIndexQueryKey(
  options?: Parameters<typeof client.api.v2.location.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/location/', keyArgs] as const
}

export function getApiV2LocationIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.location.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.location.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.location.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.location.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2LocationIndexQueryKey>
  >({
    queryKey: getApiV2LocationIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.location.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2LocationIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.location.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.location.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.location.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LocationIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.location.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2LocationIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2LocationIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.location.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.location.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.location.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LocationIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.location.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2LocationIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2LocationIdIndexQueryKey(
  params: Parameters<typeof client.api.v2.location>[0],
) {
  return ['api', '/api/v2/location/{id}/', params] as const
}

export function getApiV2LocationIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.location>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.location>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.location>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.location>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.location>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2LocationIdIndexQueryKey>
  >({
    queryKey: getApiV2LocationIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .location(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2LocationIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.location>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.location>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.location>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.location>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LocationIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.location>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2LocationIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2LocationIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.location>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.location>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.location>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.location>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LocationIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.location>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2LocationIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2LocationAreaIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['location-area']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/location-area/', keyArgs] as const
}

export function getApiV2LocationAreaIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['location-area']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['location-area']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['location-area']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['location-area']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2LocationAreaIndexQueryKey>
  >({
    queryKey: getApiV2LocationAreaIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['location-area'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2LocationAreaIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['location-area']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['location-area']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['location-area']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LocationAreaIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['location-area']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2LocationAreaIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2LocationAreaIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['location-area']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['location-area']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['location-area']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LocationAreaIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['location-area']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2LocationAreaIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2LocationAreaIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['location-area']>[0],
) {
  return ['api', '/api/v2/location-area/{id}/', params] as const
}

export function getApiV2LocationAreaIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['location-area']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['location-area']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['location-area']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['location-area']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['location-area']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2LocationAreaIdIndexQueryKey>
  >({
    queryKey: getApiV2LocationAreaIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['location-area'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2LocationAreaIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['location-area']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['location-area']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['location-area']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['location-area']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LocationAreaIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['location-area']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2LocationAreaIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2LocationAreaIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['location-area']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['location-area']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['location-area']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['location-area']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LocationAreaIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['location-area']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2LocationAreaIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2MachineIndexQueryKey(
  options?: Parameters<typeof client.api.v2.machine.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/machine/', keyArgs] as const
}

export function getApiV2MachineIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.machine.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.machine.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.machine.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.machine.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2MachineIndexQueryKey>
  >({
    queryKey: getApiV2MachineIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.machine.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2MachineIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.machine.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.machine.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.machine.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MachineIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.machine.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2MachineIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2MachineIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.machine.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.machine.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.machine.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MachineIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.machine.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2MachineIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2MachineIdIndexQueryKey(
  params: Parameters<typeof client.api.v2.machine>[0],
) {
  return ['api', '/api/v2/machine/{id}/', params] as const
}

export function getApiV2MachineIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.machine>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.machine>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.machine>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.machine>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.machine>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2MachineIdIndexQueryKey>
  >({
    queryKey: getApiV2MachineIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .machine(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2MachineIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.machine>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.machine>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.machine>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.machine>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MachineIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.machine>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2MachineIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2MachineIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.machine>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.machine>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.machine>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.machine>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MachineIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.machine>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2MachineIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2MoveIndexQueryKey(options?: Parameters<typeof client.api.v2.move.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/move/', keyArgs] as const
}

export function getApiV2MoveIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.move.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.move.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.move.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.move.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2MoveIndexQueryKey>
  >({
    queryKey: getApiV2MoveIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.move.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2MoveIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.move.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.move.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.move.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.move.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2MoveIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2MoveIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.move.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.move.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.move.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.move.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2MoveIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2MoveIdIndexQueryKey(params: Parameters<typeof client.api.v2.move>[0]) {
  return ['api', '/api/v2/move/{id}/', params] as const
}

export function getApiV2MoveIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.move>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.move>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.move>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.move>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.move>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2MoveIdIndexQueryKey>
  >({
    queryKey: getApiV2MoveIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .move(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2MoveIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.move>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.move>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.move>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.move>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.move>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2MoveIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2MoveIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.move>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.move>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.move>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.move>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.move>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2MoveIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2MoveAilmentIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['move-ailment']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/move-ailment/', keyArgs] as const
}

export function getApiV2MoveAilmentIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['move-ailment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['move-ailment']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['move-ailment']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['move-ailment']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2MoveAilmentIndexQueryKey>
  >({
    queryKey: getApiV2MoveAilmentIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['move-ailment'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2MoveAilmentIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['move-ailment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['move-ailment']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['move-ailment']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveAilmentIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['move-ailment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2MoveAilmentIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2MoveAilmentIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['move-ailment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['move-ailment']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['move-ailment']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveAilmentIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['move-ailment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2MoveAilmentIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2MoveAilmentIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['move-ailment']>[0],
) {
  return ['api', '/api/v2/move-ailment/{id}/', params] as const
}

export function getApiV2MoveAilmentIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-ailment']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-ailment']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['move-ailment']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['move-ailment']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-ailment']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2MoveAilmentIdIndexQueryKey>
  >({
    queryKey: getApiV2MoveAilmentIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['move-ailment'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2MoveAilmentIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-ailment']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-ailment']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['move-ailment']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-ailment']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveAilmentIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['move-ailment']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2MoveAilmentIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2MoveAilmentIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-ailment']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-ailment']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['move-ailment']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-ailment']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveAilmentIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['move-ailment']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2MoveAilmentIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2MoveBattleStyleIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['move-battle-style']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/move-battle-style/', keyArgs] as const
}

export function getApiV2MoveBattleStyleIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['move-battle-style']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['move-battle-style']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['move-battle-style']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['move-battle-style']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2MoveBattleStyleIndexQueryKey>
  >({
    queryKey: getApiV2MoveBattleStyleIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['move-battle-style'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2MoveBattleStyleIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['move-battle-style']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['move-battle-style']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['move-battle-style']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveBattleStyleIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['move-battle-style']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2MoveBattleStyleIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2MoveBattleStyleIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['move-battle-style']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['move-battle-style']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['move-battle-style']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveBattleStyleIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['move-battle-style']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2MoveBattleStyleIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2MoveBattleStyleIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['move-battle-style']>[0],
) {
  return ['api', '/api/v2/move-battle-style/{id}/', params] as const
}

export function getApiV2MoveBattleStyleIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-battle-style']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-battle-style']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['move-battle-style']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['move-battle-style']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-battle-style']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2MoveBattleStyleIdIndexQueryKey>
  >({
    queryKey: getApiV2MoveBattleStyleIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['move-battle-style'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2MoveBattleStyleIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-battle-style']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-battle-style']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['move-battle-style']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-battle-style']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveBattleStyleIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['move-battle-style']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2MoveBattleStyleIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2MoveBattleStyleIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-battle-style']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-battle-style']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['move-battle-style']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-battle-style']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveBattleStyleIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['move-battle-style']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2MoveBattleStyleIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2MoveCategoryIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['move-category']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/move-category/', keyArgs] as const
}

export function getApiV2MoveCategoryIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['move-category']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['move-category']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['move-category']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['move-category']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2MoveCategoryIndexQueryKey>
  >({
    queryKey: getApiV2MoveCategoryIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['move-category'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2MoveCategoryIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['move-category']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['move-category']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['move-category']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveCategoryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['move-category']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2MoveCategoryIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2MoveCategoryIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['move-category']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['move-category']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['move-category']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveCategoryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['move-category']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2MoveCategoryIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2MoveCategoryIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['move-category']>[0],
) {
  return ['api', '/api/v2/move-category/{id}/', params] as const
}

export function getApiV2MoveCategoryIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-category']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-category']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['move-category']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['move-category']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-category']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2MoveCategoryIdIndexQueryKey>
  >({
    queryKey: getApiV2MoveCategoryIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['move-category'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2MoveCategoryIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-category']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-category']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['move-category']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-category']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveCategoryIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['move-category']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2MoveCategoryIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2MoveCategoryIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-category']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-category']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['move-category']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-category']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveCategoryIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['move-category']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2MoveCategoryIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2MoveDamageClassIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['move-damage-class']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/move-damage-class/', keyArgs] as const
}

export function getApiV2MoveDamageClassIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['move-damage-class']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['move-damage-class']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['move-damage-class']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['move-damage-class']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2MoveDamageClassIndexQueryKey>
  >({
    queryKey: getApiV2MoveDamageClassIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['move-damage-class'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2MoveDamageClassIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['move-damage-class']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['move-damage-class']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['move-damage-class']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveDamageClassIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['move-damage-class']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2MoveDamageClassIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2MoveDamageClassIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['move-damage-class']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['move-damage-class']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['move-damage-class']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveDamageClassIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['move-damage-class']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2MoveDamageClassIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2MoveDamageClassIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['move-damage-class']>[0],
) {
  return ['api', '/api/v2/move-damage-class/{id}/', params] as const
}

export function getApiV2MoveDamageClassIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-damage-class']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-damage-class']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['move-damage-class']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['move-damage-class']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-damage-class']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2MoveDamageClassIdIndexQueryKey>
  >({
    queryKey: getApiV2MoveDamageClassIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['move-damage-class'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2MoveDamageClassIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-damage-class']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-damage-class']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['move-damage-class']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-damage-class']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveDamageClassIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['move-damage-class']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2MoveDamageClassIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2MoveDamageClassIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-damage-class']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-damage-class']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['move-damage-class']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-damage-class']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveDamageClassIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['move-damage-class']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2MoveDamageClassIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2MoveLearnMethodIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['move-learn-method']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/move-learn-method/', keyArgs] as const
}

export function getApiV2MoveLearnMethodIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['move-learn-method']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['move-learn-method']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['move-learn-method']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['move-learn-method']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2MoveLearnMethodIndexQueryKey>
  >({
    queryKey: getApiV2MoveLearnMethodIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['move-learn-method'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2MoveLearnMethodIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['move-learn-method']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['move-learn-method']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['move-learn-method']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveLearnMethodIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['move-learn-method']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2MoveLearnMethodIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2MoveLearnMethodIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['move-learn-method']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['move-learn-method']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['move-learn-method']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveLearnMethodIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['move-learn-method']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2MoveLearnMethodIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2MoveLearnMethodIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['move-learn-method']>[0],
) {
  return ['api', '/api/v2/move-learn-method/{id}/', params] as const
}

export function getApiV2MoveLearnMethodIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-learn-method']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-learn-method']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['move-learn-method']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['move-learn-method']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-learn-method']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2MoveLearnMethodIdIndexQueryKey>
  >({
    queryKey: getApiV2MoveLearnMethodIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['move-learn-method'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2MoveLearnMethodIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-learn-method']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-learn-method']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['move-learn-method']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-learn-method']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveLearnMethodIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['move-learn-method']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2MoveLearnMethodIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2MoveLearnMethodIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-learn-method']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-learn-method']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['move-learn-method']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-learn-method']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveLearnMethodIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['move-learn-method']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2MoveLearnMethodIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2MoveTargetIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['move-target']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/move-target/', keyArgs] as const
}

export function getApiV2MoveTargetIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['move-target']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['move-target']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['move-target']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['move-target']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2MoveTargetIndexQueryKey>
  >({
    queryKey: getApiV2MoveTargetIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['move-target'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2MoveTargetIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['move-target']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['move-target']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['move-target']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveTargetIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['move-target']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2MoveTargetIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2MoveTargetIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['move-target']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['move-target']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['move-target']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveTargetIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['move-target']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2MoveTargetIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2MoveTargetIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['move-target']>[0],
) {
  return ['api', '/api/v2/move-target/{id}/', params] as const
}

export function getApiV2MoveTargetIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-target']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-target']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['move-target']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['move-target']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-target']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2MoveTargetIdIndexQueryKey>
  >({
    queryKey: getApiV2MoveTargetIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['move-target'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2MoveTargetIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-target']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-target']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['move-target']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-target']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveTargetIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['move-target']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2MoveTargetIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2MoveTargetIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-target']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-target']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['move-target']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-target']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2MoveTargetIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['move-target']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2MoveTargetIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2NatureIndexQueryKey(
  options?: Parameters<typeof client.api.v2.nature.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/nature/', keyArgs] as const
}

export function getApiV2NatureIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.nature.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.nature.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.nature.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.nature.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2NatureIndexQueryKey>
  >({
    queryKey: getApiV2NatureIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.nature.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2NatureIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.nature.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.nature.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.nature.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2NatureIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.nature.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2NatureIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2NatureIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.nature.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.nature.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.nature.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2NatureIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.nature.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2NatureIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2NatureIdIndexQueryKey(params: Parameters<typeof client.api.v2.nature>[0]) {
  return ['api', '/api/v2/nature/{id}/', params] as const
}

export function getApiV2NatureIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.nature>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.nature>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.nature>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.nature>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.nature>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2NatureIdIndexQueryKey>
  >({
    queryKey: getApiV2NatureIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .nature(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2NatureIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.nature>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.nature>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.nature>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.nature>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2NatureIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.nature>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2NatureIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2NatureIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.nature>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.nature>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.nature>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.nature>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2NatureIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.nature>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2NatureIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2PalParkAreaIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['pal-park-area']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/pal-park-area/', keyArgs] as const
}

export function getApiV2PalParkAreaIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pal-park-area']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pal-park-area']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['pal-park-area']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['pal-park-area']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PalParkAreaIndexQueryKey>
  >({
    queryKey: getApiV2PalParkAreaIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['pal-park-area'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PalParkAreaIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pal-park-area']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pal-park-area']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['pal-park-area']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PalParkAreaIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['pal-park-area']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PalParkAreaIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2PalParkAreaIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pal-park-area']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pal-park-area']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['pal-park-area']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PalParkAreaIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['pal-park-area']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PalParkAreaIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2PalParkAreaIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['pal-park-area']>[0],
) {
  return ['api', '/api/v2/pal-park-area/{id}/', params] as const
}

export function getApiV2PalParkAreaIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pal-park-area']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pal-park-area']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['pal-park-area']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['pal-park-area']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pal-park-area']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PalParkAreaIdIndexQueryKey>
  >({
    queryKey: getApiV2PalParkAreaIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['pal-park-area'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PalParkAreaIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pal-park-area']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pal-park-area']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['pal-park-area']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pal-park-area']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PalParkAreaIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['pal-park-area']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2PalParkAreaIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2PalParkAreaIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pal-park-area']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pal-park-area']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['pal-park-area']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pal-park-area']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PalParkAreaIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['pal-park-area']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2PalParkAreaIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2PokedexIndexQueryKey(
  options?: Parameters<typeof client.api.v2.pokedex.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/pokedex/', keyArgs] as const
}

export function getApiV2PokedexIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.pokedex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.pokedex.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.pokedex.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.pokedex.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PokedexIndexQueryKey>
  >({
    queryKey: getApiV2PokedexIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.pokedex.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PokedexIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.pokedex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.pokedex.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.pokedex.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokedexIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.pokedex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PokedexIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2PokedexIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.pokedex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.pokedex.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.pokedex.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokedexIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.pokedex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PokedexIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2PokedexIdIndexQueryKey(
  params: Parameters<typeof client.api.v2.pokedex>[0],
) {
  return ['api', '/api/v2/pokedex/{id}/', params] as const
}

export function getApiV2PokedexIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pokedex>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pokedex>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.pokedex>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.pokedex>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.pokedex>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PokedexIdIndexQueryKey>
  >({
    queryKey: getApiV2PokedexIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .pokedex(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PokedexIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pokedex>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pokedex>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.pokedex>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.pokedex>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokedexIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.pokedex>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2PokedexIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2PokedexIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pokedex>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pokedex>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.pokedex>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.pokedex>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokedexIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.pokedex>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2PokedexIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2PokemonIndexQueryKey(
  options?: Parameters<typeof client.api.v2.pokemon.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/pokemon/', keyArgs] as const
}

export function getApiV2PokemonIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.pokemon.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.pokemon.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.pokemon.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.pokemon.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PokemonIndexQueryKey>
  >({
    queryKey: getApiV2PokemonIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.pokemon.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PokemonIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.pokemon.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.pokemon.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.pokemon.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.pokemon.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PokemonIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2PokemonIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.pokemon.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.pokemon.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.pokemon.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.pokemon.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PokemonIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2PokemonIdIndexQueryKey(
  params: Parameters<typeof client.api.v2.pokemon>[0],
) {
  return ['api', '/api/v2/pokemon/{id}/', params] as const
}

export function getApiV2PokemonIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.pokemon>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.pokemon>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PokemonIdIndexQueryKey>
  >({
    queryKey: getApiV2PokemonIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .pokemon(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PokemonIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.pokemon>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.pokemon>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2PokemonIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2PokemonIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.pokemon>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.pokemon>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2PokemonIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2PokemonColorIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['pokemon-color']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/pokemon-color/', keyArgs] as const
}

export function getApiV2PokemonColorIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-color']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-color']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['pokemon-color']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['pokemon-color']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PokemonColorIndexQueryKey>
  >({
    queryKey: getApiV2PokemonColorIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['pokemon-color'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PokemonColorIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-color']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-color']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['pokemon-color']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonColorIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['pokemon-color']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PokemonColorIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2PokemonColorIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-color']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-color']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['pokemon-color']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonColorIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['pokemon-color']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PokemonColorIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2PokemonColorIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['pokemon-color']>[0],
) {
  return ['api', '/api/v2/pokemon-color/{id}/', params] as const
}

export function getApiV2PokemonColorIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-color']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-color']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['pokemon-color']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-color']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-color']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PokemonColorIdIndexQueryKey>
  >({
    queryKey: getApiV2PokemonColorIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['pokemon-color'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PokemonColorIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-color']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-color']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['pokemon-color']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-color']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonColorIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-color']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2PokemonColorIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2PokemonColorIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-color']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-color']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['pokemon-color']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-color']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonColorIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-color']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2PokemonColorIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2PokemonFormIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['pokemon-form']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/pokemon-form/', keyArgs] as const
}

export function getApiV2PokemonFormIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-form']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-form']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['pokemon-form']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['pokemon-form']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PokemonFormIndexQueryKey>
  >({
    queryKey: getApiV2PokemonFormIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['pokemon-form'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PokemonFormIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-form']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-form']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['pokemon-form']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonFormIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['pokemon-form']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PokemonFormIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2PokemonFormIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-form']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-form']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['pokemon-form']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonFormIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['pokemon-form']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PokemonFormIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2PokemonFormIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['pokemon-form']>[0],
) {
  return ['api', '/api/v2/pokemon-form/{id}/', params] as const
}

export function getApiV2PokemonFormIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-form']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-form']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['pokemon-form']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-form']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-form']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PokemonFormIdIndexQueryKey>
  >({
    queryKey: getApiV2PokemonFormIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['pokemon-form'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PokemonFormIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-form']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-form']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['pokemon-form']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-form']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonFormIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-form']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2PokemonFormIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2PokemonFormIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-form']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-form']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['pokemon-form']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-form']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonFormIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-form']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2PokemonFormIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2PokemonHabitatIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['pokemon-habitat']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/pokemon-habitat/', keyArgs] as const
}

export function getApiV2PokemonHabitatIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-habitat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-habitat']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['pokemon-habitat']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['pokemon-habitat']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PokemonHabitatIndexQueryKey>
  >({
    queryKey: getApiV2PokemonHabitatIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['pokemon-habitat'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PokemonHabitatIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-habitat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-habitat']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['pokemon-habitat']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonHabitatIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['pokemon-habitat']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PokemonHabitatIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2PokemonHabitatIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-habitat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-habitat']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['pokemon-habitat']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonHabitatIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['pokemon-habitat']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PokemonHabitatIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2PokemonHabitatIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['pokemon-habitat']>[0],
) {
  return ['api', '/api/v2/pokemon-habitat/{id}/', params] as const
}

export function getApiV2PokemonHabitatIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-habitat']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-habitat']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['pokemon-habitat']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-habitat']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-habitat']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PokemonHabitatIdIndexQueryKey>
  >({
    queryKey: getApiV2PokemonHabitatIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['pokemon-habitat'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PokemonHabitatIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-habitat']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-habitat']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['pokemon-habitat']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-habitat']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonHabitatIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-habitat']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2PokemonHabitatIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2PokemonHabitatIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-habitat']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-habitat']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['pokemon-habitat']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-habitat']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonHabitatIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-habitat']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2PokemonHabitatIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2PokemonShapeIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['pokemon-shape']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/pokemon-shape/', keyArgs] as const
}

export function getApiV2PokemonShapeIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-shape']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-shape']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['pokemon-shape']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['pokemon-shape']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PokemonShapeIndexQueryKey>
  >({
    queryKey: getApiV2PokemonShapeIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['pokemon-shape'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PokemonShapeIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-shape']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-shape']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['pokemon-shape']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonShapeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['pokemon-shape']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PokemonShapeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2PokemonShapeIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-shape']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-shape']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['pokemon-shape']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonShapeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['pokemon-shape']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PokemonShapeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2PokemonShapeIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['pokemon-shape']>[0],
) {
  return ['api', '/api/v2/pokemon-shape/{id}/', params] as const
}

export function getApiV2PokemonShapeIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-shape']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-shape']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['pokemon-shape']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-shape']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-shape']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PokemonShapeIdIndexQueryKey>
  >({
    queryKey: getApiV2PokemonShapeIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['pokemon-shape'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PokemonShapeIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-shape']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-shape']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['pokemon-shape']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-shape']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonShapeIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-shape']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2PokemonShapeIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2PokemonShapeIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-shape']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-shape']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['pokemon-shape']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-shape']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonShapeIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-shape']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2PokemonShapeIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2PokemonSpeciesIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['pokemon-species']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/pokemon-species/', keyArgs] as const
}

export function getApiV2PokemonSpeciesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-species']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-species']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['pokemon-species']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['pokemon-species']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PokemonSpeciesIndexQueryKey>
  >({
    queryKey: getApiV2PokemonSpeciesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['pokemon-species'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PokemonSpeciesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-species']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-species']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['pokemon-species']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonSpeciesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['pokemon-species']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PokemonSpeciesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2PokemonSpeciesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-species']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-species']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['pokemon-species']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonSpeciesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['pokemon-species']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PokemonSpeciesIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2PokemonSpeciesIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['pokemon-species']>[0],
) {
  return ['api', '/api/v2/pokemon-species/{id}/', params] as const
}

export function getApiV2PokemonSpeciesIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-species']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-species']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['pokemon-species']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-species']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-species']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PokemonSpeciesIdIndexQueryKey>
  >({
    queryKey: getApiV2PokemonSpeciesIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['pokemon-species'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PokemonSpeciesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-species']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-species']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['pokemon-species']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-species']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonSpeciesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-species']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2PokemonSpeciesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2PokemonSpeciesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-species']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-species']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['pokemon-species']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-species']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonSpeciesIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-species']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2PokemonSpeciesIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2PokeathlonStatIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['pokeathlon-stat']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/pokeathlon-stat/', keyArgs] as const
}

export function getApiV2PokeathlonStatIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pokeathlon-stat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pokeathlon-stat']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['pokeathlon-stat']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['pokeathlon-stat']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PokeathlonStatIndexQueryKey>
  >({
    queryKey: getApiV2PokeathlonStatIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['pokeathlon-stat'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PokeathlonStatIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pokeathlon-stat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pokeathlon-stat']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['pokeathlon-stat']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokeathlonStatIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['pokeathlon-stat']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PokeathlonStatIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2PokeathlonStatIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pokeathlon-stat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pokeathlon-stat']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['pokeathlon-stat']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokeathlonStatIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['pokeathlon-stat']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PokeathlonStatIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2PokeathlonStatIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['pokeathlon-stat']>[0],
) {
  return ['api', '/api/v2/pokeathlon-stat/{id}/', params] as const
}

export function getApiV2PokeathlonStatIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokeathlon-stat']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokeathlon-stat']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['pokeathlon-stat']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['pokeathlon-stat']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokeathlon-stat']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PokeathlonStatIdIndexQueryKey>
  >({
    queryKey: getApiV2PokeathlonStatIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['pokeathlon-stat'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PokeathlonStatIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokeathlon-stat']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokeathlon-stat']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['pokeathlon-stat']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokeathlon-stat']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokeathlonStatIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['pokeathlon-stat']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2PokeathlonStatIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2PokeathlonStatIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokeathlon-stat']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokeathlon-stat']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['pokeathlon-stat']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokeathlon-stat']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokeathlonStatIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['pokeathlon-stat']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2PokeathlonStatIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2RegionIndexQueryKey(
  options?: Parameters<typeof client.api.v2.region.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/region/', keyArgs] as const
}

export function getApiV2RegionIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.region.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.region.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.region.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.region.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2RegionIndexQueryKey>
  >({
    queryKey: getApiV2RegionIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.region.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2RegionIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.region.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.region.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.region.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2RegionIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.region.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2RegionIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2RegionIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.region.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.region.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.region.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2RegionIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.region.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2RegionIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2RegionIdIndexQueryKey(params: Parameters<typeof client.api.v2.region>[0]) {
  return ['api', '/api/v2/region/{id}/', params] as const
}

export function getApiV2RegionIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.region>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.region>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.region>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.region>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.region>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2RegionIdIndexQueryKey>
  >({
    queryKey: getApiV2RegionIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .region(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2RegionIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.region>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.region>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.region>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.region>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2RegionIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.region>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2RegionIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2RegionIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.region>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.region>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.region>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.region>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2RegionIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.region>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2RegionIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2StatIndexQueryKey(options?: Parameters<typeof client.api.v2.stat.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/stat/', keyArgs] as const
}

export function getApiV2StatIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.stat.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.stat.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.stat.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.stat.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2StatIndexQueryKey>
  >({
    queryKey: getApiV2StatIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.stat.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2StatIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.stat.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.stat.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.stat.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2StatIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.stat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2StatIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2StatIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.stat.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.stat.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.stat.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2StatIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.stat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2StatIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2StatIdIndexQueryKey(params: Parameters<typeof client.api.v2.stat>[0]) {
  return ['api', '/api/v2/stat/{id}/', params] as const
}

export function getApiV2StatIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.stat>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.stat>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.stat>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.stat>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.stat>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2StatIdIndexQueryKey>
  >({
    queryKey: getApiV2StatIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .stat(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2StatIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.stat>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.stat>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.stat>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.stat>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2StatIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.stat>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2StatIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2StatIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.stat>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.stat>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.stat>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.stat>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2StatIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.stat>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2StatIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2SuperContestEffectIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['super-contest-effect']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/super-contest-effect/', keyArgs] as const
}

export function getApiV2SuperContestEffectIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['super-contest-effect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['super-contest-effect']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['super-contest-effect']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['super-contest-effect']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2SuperContestEffectIndexQueryKey>
  >({
    queryKey: getApiV2SuperContestEffectIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['super-contest-effect'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2SuperContestEffectIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['super-contest-effect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['super-contest-effect']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['super-contest-effect']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2SuperContestEffectIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['super-contest-effect']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2SuperContestEffectIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2SuperContestEffectIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['super-contest-effect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['super-contest-effect']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['super-contest-effect']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2SuperContestEffectIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['super-contest-effect']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2SuperContestEffectIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2SuperContestEffectIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['super-contest-effect']>[0],
) {
  return ['api', '/api/v2/super-contest-effect/{id}/', params] as const
}

export function getApiV2SuperContestEffectIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['super-contest-effect']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['super-contest-effect']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['super-contest-effect']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['super-contest-effect']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['super-contest-effect']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2SuperContestEffectIdIndexQueryKey>
  >({
    queryKey: getApiV2SuperContestEffectIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['super-contest-effect'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2SuperContestEffectIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['super-contest-effect']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['super-contest-effect']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['super-contest-effect']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['super-contest-effect']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2SuperContestEffectIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['super-contest-effect']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2SuperContestEffectIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2SuperContestEffectIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['super-contest-effect']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['super-contest-effect']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['super-contest-effect']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['super-contest-effect']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2SuperContestEffectIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['super-contest-effect']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2SuperContestEffectIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2TypeIndexQueryKey(options?: Parameters<typeof client.api.v2.type.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/type/', keyArgs] as const
}

export function getApiV2TypeIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.type.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.type.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.type.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.type.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2TypeIndexQueryKey>
  >({
    queryKey: getApiV2TypeIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.type.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2TypeIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.type.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.type.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.type.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TypeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.type.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2TypeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2TypeIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.type.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.type.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.type.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TypeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.type.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2TypeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2TypeIdIndexQueryKey(params: Parameters<typeof client.api.v2.type>[0]) {
  return ['api', '/api/v2/type/{id}/', params] as const
}

export function getApiV2TypeIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.type>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.type>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.type>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.type>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.type>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2TypeIdIndexQueryKey>
  >({
    queryKey: getApiV2TypeIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .type(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2TypeIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.type>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.type>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.type>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.type>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TypeIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.type>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2TypeIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2TypeIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.type>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.type>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.type>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.type>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TypeIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.type>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2TypeIdIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2VersionIndexQueryKey(
  options?: Parameters<typeof client.api.v2.version.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/version/', keyArgs] as const
}

export function getApiV2VersionIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.version.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2VersionIndexQueryKey>
  >({
    queryKey: getApiV2VersionIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2VersionIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2VersionIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2VersionIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2VersionIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2VersionIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2VersionIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2VersionIdIndexQueryKey(
  params: Parameters<typeof client.api.v2.version>[0],
) {
  return ['api', '/api/v2/version/{id}/', params] as const
}

export function getApiV2VersionIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.version>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.version>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.version>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.version>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.version>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2VersionIdIndexQueryKey>
  >({
    queryKey: getApiV2VersionIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .version(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2VersionIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.version>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.version>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.version>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.version>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2VersionIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.version>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2VersionIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2VersionIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.version>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.version>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.version>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.version>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2VersionIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.version>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2VersionIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2VersionGroupIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['version-group']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/version-group/', keyArgs] as const
}

export function getApiV2VersionGroupIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['version-group']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['version-group']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['version-group']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['version-group']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2VersionGroupIndexQueryKey>
  >({
    queryKey: getApiV2VersionGroupIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['version-group'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2VersionGroupIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['version-group']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['version-group']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['version-group']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2VersionGroupIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['version-group']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2VersionGroupIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2VersionGroupIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['version-group']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['version-group']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['version-group']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2VersionGroupIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['version-group']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2VersionGroupIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2VersionGroupIdIndexQueryKey(
  params: Parameters<(typeof client.api.v2)['version-group']>[0],
) {
  return ['api', '/api/v2/version-group/{id}/', params] as const
}

export function getApiV2VersionGroupIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['version-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['version-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['version-group']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v2)['version-group']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2)['version-group']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2VersionGroupIdIndexQueryKey>
  >({
    queryKey: getApiV2VersionGroupIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['version-group'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2VersionGroupIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['version-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['version-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['version-group']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['version-group']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2VersionGroupIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['version-group']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2VersionGroupIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2VersionGroupIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['version-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['version-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v2)['version-group']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2)['version-group']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2VersionGroupIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['version-group']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2VersionGroupIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2PokemonPokemonIdEncountersQueryKey(
  params: Parameters<typeof client.api.v2.pokemon>[0],
) {
  return ['api', '/api/v2/pokemon/{pokemon_id}/encounters', params] as const
}

export function getApiV2PokemonPokemonIdEncountersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['encounters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['encounters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.pokemon>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.pokemon>['encounters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['encounters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PokemonPokemonIdEncountersQueryKey>
  >({
    queryKey: getApiV2PokemonPokemonIdEncountersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .pokemon(params)
        .encounters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PokemonPokemonIdEncounters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['encounters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['encounters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.pokemon>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['encounters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonPokemonIdEncountersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.pokemon>['encounters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2PokemonPokemonIdEncountersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2PokemonPokemonIdEncounters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['encounters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['encounters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.pokemon>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['encounters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PokemonPokemonIdEncountersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.pokemon>['encounters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2PokemonPokemonIdEncountersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
