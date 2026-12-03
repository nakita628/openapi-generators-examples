import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createBills<
  TData = Extract<Awaited<ReturnType<typeof client.bills.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bills.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.bills.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBillsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bills.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBillsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createBillsOcdBillOpenstatesBillId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.bills)['ocd-bill']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.bills)['ocd-bill']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.bills)['ocd-bill']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.bills)['ocd-bill']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBillsOcdBillOpenstatesBillIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.bills)['ocd-bill']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBillsOcdBillOpenstatesBillIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createBillsJurisdictionSessionBillId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bills>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bills>>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bills>[0],
  params2: () => Parameters<ReturnType<typeof client.bills>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.bills>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.bills>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBillsJurisdictionSessionBillIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.bills>>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBillsJurisdictionSessionBillIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCommittees<
  TData = Extract<Awaited<ReturnType<typeof client.committees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.committees.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.committees.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCommitteesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.committees.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCommitteesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createCommitteesCommitteeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.committees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.committees>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.committees>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.committees>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCommitteesCommitteeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.committees>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCommitteesCommitteeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.events>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEventsEventIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventsEventIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createJurisdictions<
  TData = Extract<Awaited<ReturnType<typeof client.jurisdictions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jurisdictions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.jurisdictions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getJurisdictionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jurisdictions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getJurisdictionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createJurisdictionsJurisdictionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jurisdictions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jurisdictions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.jurisdictions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jurisdictions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getJurisdictionsJurisdictionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jurisdictions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getJurisdictionsJurisdictionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPeople<
  TData = Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.people.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.people.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.people.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPeopleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPeopleGeo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['people.geo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['people.geo']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['people.geo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleGeoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['people.geo']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPeopleGeoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
