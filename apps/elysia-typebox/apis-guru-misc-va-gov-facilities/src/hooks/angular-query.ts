import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getFacilitiesKey() {
  return ['facilities'] as const
}

export function getIdsKey() {
  return ['ids'] as const
}

export function getNearbyKey() {
  return ['nearby'] as const
}

export function getFacilitiesQueryKey(options?: Parameters<typeof client.facilities.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['facilities', '/facilities', keyArgs] as const
}

export function getFacilitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.facilities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.facilities.get>>['error'], null>,
>(options?: Parameters<typeof client.facilities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.facilities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFacilitiesQueryKey>
  >({
    queryKey: getFacilitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.facilities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectFacilities<
  TData = Extract<Awaited<ReturnType<typeof client.facilities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.facilities.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.facilities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFacilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.facilities.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFacilitiesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getFacilitiesAllQueryKey() {
  return ['facilities', '/facilities/all'] as const
}

export function getFacilitiesAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.facilities.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.facilities.all.get>>['error'], null>,
>(options: Parameters<typeof client.facilities.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.facilities.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFacilitiesAllQueryKey>
  >({
    queryKey: getFacilitiesAllQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.facilities.all.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectFacilitiesAll<
  TData = Extract<Awaited<ReturnType<typeof client.facilities.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.facilities.all.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.facilities.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFacilitiesAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.facilities.all.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFacilitiesAllQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getFacilitiesIdQueryKey(params: Parameters<typeof client.facilities>[0]) {
  return ['facilities', '/facilities/{id}', params] as const
}

export function getFacilitiesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.facilities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.facilities>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.facilities>[0],
  options?: Parameters<ReturnType<typeof client.facilities>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.facilities>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFacilitiesIdQueryKey>
  >({
    queryKey: getFacilitiesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .facilities(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectFacilitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.facilities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.facilities>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.facilities>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.facilities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFacilitiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.facilities>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFacilitiesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getIdsQueryKey(options?: Parameters<typeof client.ids.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ids', '/ids', keyArgs] as const
}

export function getIdsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ids.get>>['error'], null>,
>(options?: Parameters<typeof client.ids.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ids.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIdsQueryKey>
  >({
    queryKey: getIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectIds<
  TData = Extract<Awaited<ReturnType<typeof client.ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ids.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ids.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ids.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIdsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getNearbyQueryKey(options?: Parameters<typeof client.nearby.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nearby', '/nearby', keyArgs] as const
}

export function getNearbyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nearby.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nearby.get>>['error'], null>,
>(options?: Parameters<typeof client.nearby.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nearby.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNearbyQueryKey>
  >({
    queryKey: getNearbyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nearby.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectNearby<
  TData = Extract<Awaited<ReturnType<typeof client.nearby.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nearby.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nearby.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNearbyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nearby.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNearbyQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
