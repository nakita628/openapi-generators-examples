import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getBillsKey() {
  return ['bills'] as const
}

export function getCommitteesKey() {
  return ['committees'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getJurisdictionsKey() {
  return ['jurisdictions'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getPeopleKey() {
  return ['people'] as const
}

export function getPeopleGeoKey() {
  return ['people.geo'] as const
}

export function getBillsQueryKey(options?: Parameters<typeof client.bills.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bills', '/bills', keyArgs] as const
}

export function getBillsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.bills.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bills.get>>['error'], null>,
>(options?: Parameters<typeof client.bills.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bills.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBillsQueryKey>
  >({
    queryKey: getBillsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bills.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBills<
  TData = Extract<Awaited<ReturnType<typeof client.bills.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bills.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bills.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBillsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bills.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBillsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBills<
  TData = Extract<Awaited<ReturnType<typeof client.bills.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bills.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bills.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBillsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bills.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBillsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBillsOcdBillOpenstatesBillIdQueryKey(
  params: Parameters<(typeof client.bills)['ocd-bill']>[0],
  options?: Parameters<ReturnType<(typeof client.bills)['ocd-bill']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bills', '/bills/ocd-bill/{openstates_bill_id}', params, keyArgs] as const
}

export function getBillsOcdBillOpenstatesBillIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.bills)['ocd-bill']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.bills)['ocd-bill']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.bills)['ocd-bill']>[0],
  options?: Parameters<ReturnType<(typeof client.bills)['ocd-bill']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.bills)['ocd-bill']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillsOcdBillOpenstatesBillIdQueryKey>
  >({
    queryKey: getBillsOcdBillOpenstatesBillIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bills['ocd-bill'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBillsOcdBillOpenstatesBillId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.bills)['ocd-bill']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.bills)['ocd-bill']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.bills)['ocd-bill']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.bills)['ocd-bill']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillsOcdBillOpenstatesBillIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.bills)['ocd-bill']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBillsOcdBillOpenstatesBillIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBillsOcdBillOpenstatesBillId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.bills)['ocd-bill']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.bills)['ocd-bill']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.bills)['ocd-bill']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.bills)['ocd-bill']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillsOcdBillOpenstatesBillIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.bills)['ocd-bill']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBillsOcdBillOpenstatesBillIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getBillsJurisdictionSessionBillIdQueryKey(
  params: Parameters<typeof client.bills>[0],
  params2: Parameters<ReturnType<typeof client.bills>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bills>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bills>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bills',
    '/bills/{jurisdiction}/{session}/{bill_id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getBillsJurisdictionSessionBillIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bills>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bills>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bills>[0],
  params2: Parameters<ReturnType<typeof client.bills>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bills>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bills>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bills>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillsJurisdictionSessionBillIdQueryKey>
  >({
    queryKey: getBillsJurisdictionSessionBillIdQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bills(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBillsJurisdictionSessionBillId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bills>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bills>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bills>[0],
  params2: Parameters<ReturnType<typeof client.bills>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bills>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bills>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillsJurisdictionSessionBillIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bills>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBillsJurisdictionSessionBillIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBillsJurisdictionSessionBillId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bills>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bills>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bills>[0],
  params2: Parameters<ReturnType<typeof client.bills>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.bills>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bills>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillsJurisdictionSessionBillIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bills>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBillsJurisdictionSessionBillIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommitteesQueryKey(options?: Parameters<typeof client.committees.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committees', '/committees', keyArgs] as const
}

export function getCommitteesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.committees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.committees.get>>['error'], null>,
>(options?: Parameters<typeof client.committees.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.committees.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteesQueryKey>
  >({
    queryKey: getCommitteesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.committees.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommittees<
  TData = Extract<Awaited<ReturnType<typeof client.committees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.committees.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.committees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.committees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCommitteesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommittees<
  TData = Extract<Awaited<ReturnType<typeof client.committees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.committees.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.committees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.committees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCommitteesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCommitteesCommitteeIdQueryKey(
  params: Parameters<typeof client.committees>[0],
  options?: Parameters<ReturnType<typeof client.committees>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['committees', '/committees/{committee_id}', params, keyArgs] as const
}

export function getCommitteesCommitteeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.committees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.committees>[0],
  options?: Parameters<ReturnType<typeof client.committees>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.committees>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommitteesCommitteeIdQueryKey>
  >({
    queryKey: getCommitteesCommitteeIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .committees(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommitteesCommitteeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.committees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.committees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.committees>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteesCommitteeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.committees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommitteesCommitteeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommitteesCommitteeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.committees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.committees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.committees>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommitteesCommitteeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.committees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommitteesCommitteeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEventsQueryKey(options?: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function getEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: Parameters<typeof client.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsQueryKey>
  >({
    queryKey: getEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEventsEventIdQueryKey(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/{event_id}', params, keyArgs] as const
}

export function getEventsEventIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsEventIdQueryKey>
  >({
    queryKey: getEventsEventIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsEventIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsEventIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsEventIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getJurisdictionsQueryKey(options?: Parameters<typeof client.jurisdictions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jurisdictions', '/jurisdictions', keyArgs] as const
}

export function getJurisdictionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.jurisdictions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jurisdictions.get>>['error'], null>,
>(options?: Parameters<typeof client.jurisdictions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.jurisdictions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJurisdictionsQueryKey>
  >({
    queryKey: getJurisdictionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.jurisdictions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useJurisdictions<
  TData = Extract<Awaited<ReturnType<typeof client.jurisdictions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jurisdictions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.jurisdictions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJurisdictionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jurisdictions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJurisdictionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJurisdictions<
  TData = Extract<Awaited<ReturnType<typeof client.jurisdictions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jurisdictions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.jurisdictions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJurisdictionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jurisdictions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJurisdictionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getJurisdictionsJurisdictionIdQueryKey(
  params: Parameters<typeof client.jurisdictions>[0],
  options?: Parameters<ReturnType<typeof client.jurisdictions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jurisdictions', '/jurisdictions/{jurisdiction_id}', params, keyArgs] as const
}

export function getJurisdictionsJurisdictionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jurisdictions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jurisdictions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jurisdictions>[0],
  options?: Parameters<ReturnType<typeof client.jurisdictions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jurisdictions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJurisdictionsJurisdictionIdQueryKey>
  >({
    queryKey: getJurisdictionsJurisdictionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .jurisdictions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJurisdictionsJurisdictionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jurisdictions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jurisdictions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jurisdictions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jurisdictions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJurisdictionsJurisdictionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jurisdictions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getJurisdictionsJurisdictionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseJurisdictionsJurisdictionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jurisdictions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jurisdictions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jurisdictions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jurisdictions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJurisdictionsJurisdictionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jurisdictions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getJurisdictionsJurisdictionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMetricsQueryKey() {
  return ['metrics', '/metrics'] as const
}

export function getMetricsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(options?: Parameters<typeof client.metrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsQueryKey>
  >({
    queryKey: getMetricsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPeopleQueryKey(options?: Parameters<typeof client.people.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['people', '/people', keyArgs] as const
}

export function getPeopleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.people.get>>['error'], null>,
>(options?: Parameters<typeof client.people.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleQueryKey>
  >({
    queryKey: getPeopleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.people.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePeople<
  TData = Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.people.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPeopleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.people.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPeopleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePeople<
  TData = Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.people.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPeopleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.people.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPeopleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPeopleGeoQueryKey(options: Parameters<(typeof client)['people.geo']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['people.geo', '/people.geo', keyArgs] as const
}

export function getPeopleGeoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['people.geo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['people.geo']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['people.geo']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['people.geo']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleGeoQueryKey>
  >({
    queryKey: getPeopleGeoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['people.geo'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePeopleGeo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['people.geo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['people.geo']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['people.geo']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPeopleGeoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['people.geo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPeopleGeoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePeopleGeo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['people.geo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['people.geo']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['people.geo']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPeopleGeoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['people.geo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPeopleGeoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
