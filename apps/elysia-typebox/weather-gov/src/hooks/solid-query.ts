import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAlertsKey() {
  return ['alerts'] as const
}

export function getAviationKey() {
  return ['aviation'] as const
}

export function getGlossaryKey() {
  return ['glossary'] as const
}

export function getIconsKey() {
  return ['icons'] as const
}

export function getOfficesKey() {
  return ['offices'] as const
}

export function getProductsKey() {
  return ['products'] as const
}

export function getRadarKey() {
  return ['radar'] as const
}

export function getRadioKey() {
  return ['radio'] as const
}

export function getStationsKey() {
  return ['stations'] as const
}

export function getThumbnailsKey() {
  return ['thumbnails'] as const
}

export function getZonesKey() {
  return ['zones'] as const
}

export function getAlertsQueryKey(options?: Parameters<typeof client.alerts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['alerts', '/alerts', keyArgs] as const
}

export function getAlertsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.get>>['error'], null>,
>(options?: Parameters<typeof client.alerts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAlertsQueryKey>
  >({
    queryKey: getAlertsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.alerts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAlerts<
  TData = Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAlertsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alerts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAlertsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAlertsActiveQueryKey(options?: Parameters<typeof client.alerts.active.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['alerts', '/alerts/active', keyArgs] as const
}

export function getAlertsActiveQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.alerts.active.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.active.get>>['error'], null>,
>(options?: Parameters<typeof client.alerts.active.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.alerts.active.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAlertsActiveQueryKey>
  >({
    queryKey: getAlertsActiveQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.alerts.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAlertsActive<
  TData = Extract<Awaited<ReturnType<typeof client.alerts.active.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.active.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.alerts.active.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAlertsActiveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alerts.active.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAlertsActiveQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAlertsActiveCountQueryKey() {
  return ['alerts', '/alerts/active/count'] as const
}

export function getAlertsActiveCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.alerts.active.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.active.count.get>>['error'], null>,
>(options?: Parameters<typeof client.alerts.active.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.alerts.active.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAlertsActiveCountQueryKey>
  >({
    queryKey: getAlertsActiveCountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.alerts.active.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAlertsActiveCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.alerts.active.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.active.count.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.alerts.active.count.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAlertsActiveCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alerts.active.count.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAlertsActiveCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAlertsActiveZoneZoneIdQueryKey(
  params: Parameters<typeof client.alerts.active.zone>[0],
) {
  return ['alerts', '/alerts/active/zone/{zoneId}', params] as const
}

export function getAlertsActiveZoneZoneIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts.active.zone>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts.active.zone>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.alerts.active.zone>[0],
  options?: Parameters<ReturnType<typeof client.alerts.active.zone>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.alerts.active.zone>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlertsActiveZoneZoneIdQueryKey>
  >({
    queryKey: getAlertsActiveZoneZoneIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.alerts.active
        .zone(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAlertsActiveZoneZoneId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts.active.zone>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts.active.zone>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.alerts.active.zone>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.alerts.active.zone>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAlertsActiveZoneZoneIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.alerts.active.zone>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAlertsActiveZoneZoneIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAlertsActiveAreaAreaQueryKey(
  params: Parameters<typeof client.alerts.active.area>[0],
) {
  return ['alerts', '/alerts/active/area/{area}', params] as const
}

export function getAlertsActiveAreaAreaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts.active.area>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts.active.area>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.alerts.active.area>[0],
  options?: Parameters<ReturnType<typeof client.alerts.active.area>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.alerts.active.area>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlertsActiveAreaAreaQueryKey>
  >({
    queryKey: getAlertsActiveAreaAreaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.alerts.active
        .area(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAlertsActiveAreaArea<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts.active.area>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts.active.area>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.alerts.active.area>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.alerts.active.area>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAlertsActiveAreaAreaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.alerts.active.area>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAlertsActiveAreaAreaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAlertsActiveRegionRegionQueryKey(
  params: Parameters<typeof client.alerts.active.region>[0],
) {
  return ['alerts', '/alerts/active/region/{region}', params] as const
}

export function getAlertsActiveRegionRegionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts.active.region>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts.active.region>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.alerts.active.region>[0],
  options?: Parameters<ReturnType<typeof client.alerts.active.region>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.alerts.active.region>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlertsActiveRegionRegionQueryKey>
  >({
    queryKey: getAlertsActiveRegionRegionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.alerts.active
        .region(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAlertsActiveRegionRegion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts.active.region>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts.active.region>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.alerts.active.region>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.alerts.active.region>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAlertsActiveRegionRegionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.alerts.active.region>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAlertsActiveRegionRegionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAlertsTypesQueryKey() {
  return ['alerts', '/alerts/types'] as const
}

export function getAlertsTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.alerts.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.types.get>>['error'], null>,
>(options?: Parameters<typeof client.alerts.types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.alerts.types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAlertsTypesQueryKey>
  >({
    queryKey: getAlertsTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.alerts.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAlertsTypes<
  TData = Extract<Awaited<ReturnType<typeof client.alerts.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.types.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.alerts.types.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAlertsTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alerts.types.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAlertsTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAlertsIdQueryKey(params: Parameters<typeof client.alerts>[0]) {
  return ['alerts', '/alerts/{id}', params] as const
}

export function getAlertsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.alerts>[0],
  options?: Parameters<ReturnType<typeof client.alerts>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAlertsIdQueryKey>
  >({
    queryKey: getAlertsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .alerts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAlertsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.alerts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAlertsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.alerts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAlertsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAviationCwsusCwsuIdQueryKey(
  params: Parameters<typeof client.aviation.cwsus>[0],
) {
  return ['aviation', '/aviation/cwsus/{cwsuId}', params] as const
}

export function getAviationCwsusCwsuIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aviation.cwsus>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aviation.cwsus>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.aviation.cwsus>[0],
  options?: Parameters<ReturnType<typeof client.aviation.cwsus>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.aviation.cwsus>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAviationCwsusCwsuIdQueryKey>
  >({
    queryKey: getAviationCwsusCwsuIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aviation
        .cwsus(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAviationCwsusCwsuId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aviation.cwsus>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aviation.cwsus>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.aviation.cwsus>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.aviation.cwsus>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAviationCwsusCwsuIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.aviation.cwsus>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAviationCwsusCwsuIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAviationCwsusCwsuIdCwasQueryKey(
  params: Parameters<typeof client.aviation.cwsus>[0],
) {
  return ['aviation', '/aviation/cwsus/{cwsuId}/cwas', params] as const
}

export function getAviationCwsusCwsuIdCwasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.aviation.cwsus>[0],
  options?: Parameters<ReturnType<typeof client.aviation.cwsus>['cwas']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAviationCwsusCwsuIdCwasQueryKey>
  >({
    queryKey: getAviationCwsusCwsuIdCwasQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aviation
        .cwsus(params)
        .cwas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAviationCwsusCwsuIdCwas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.aviation.cwsus>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAviationCwsusCwsuIdCwasQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.aviation.cwsus>['cwas']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAviationCwsusCwsuIdCwasQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAviationCwsusCwsuIdCwasDateSequenceQueryKey(
  params: Parameters<typeof client.aviation.cwsus>[0],
  params2: Parameters<ReturnType<typeof client.aviation.cwsus>['cwas']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']>>[0],
) {
  return [
    'aviation',
    '/aviation/cwsus/{cwsuId}/cwas/{date}/{sequence}',
    params,
    params2,
    params3,
  ] as const
}

export function getAviationCwsusCwsuIdCwasDateSequenceQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.aviation.cwsus>[0],
  params2: Parameters<ReturnType<typeof client.aviation.cwsus>['cwas']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAviationCwsusCwsuIdCwasDateSequenceQueryKey>
  >({
    queryKey: getAviationCwsusCwsuIdCwasDateSequenceQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aviation
        .cwsus(params)
        .cwas(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAviationCwsusCwsuIdCwasDateSequence<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.aviation.cwsus>[0],
  params2: () => Parameters<ReturnType<typeof client.aviation.cwsus>['cwas']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAviationCwsusCwsuIdCwasDateSequenceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAviationCwsusCwsuIdCwasDateSequenceQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAviationSigmetsQueryKey(
  options?: Parameters<typeof client.aviation.sigmets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aviation', '/aviation/sigmets', keyArgs] as const
}

export function getAviationSigmetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.aviation.sigmets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aviation.sigmets.get>>['error'], null>,
>(options?: Parameters<typeof client.aviation.sigmets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.aviation.sigmets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAviationSigmetsQueryKey>
  >({
    queryKey: getAviationSigmetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aviation.sigmets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAviationSigmets<
  TData = Extract<Awaited<ReturnType<typeof client.aviation.sigmets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aviation.sigmets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.aviation.sigmets.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAviationSigmetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aviation.sigmets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAviationSigmetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAviationSigmetsAtsuQueryKey(
  params: Parameters<typeof client.aviation.sigmets>[0],
) {
  return ['aviation', '/aviation/sigmets/{atsu}', params] as const
}

export function getAviationSigmetsAtsuQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aviation.sigmets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aviation.sigmets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.aviation.sigmets>[0],
  options?: Parameters<ReturnType<typeof client.aviation.sigmets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.aviation.sigmets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAviationSigmetsAtsuQueryKey>
  >({
    queryKey: getAviationSigmetsAtsuQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aviation
        .sigmets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAviationSigmetsAtsu<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aviation.sigmets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aviation.sigmets>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.aviation.sigmets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.aviation.sigmets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAviationSigmetsAtsuQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.aviation.sigmets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAviationSigmetsAtsuQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAviationSigmetsAtsuDateQueryKey(
  params: Parameters<typeof client.aviation.sigmets>[0],
  params2: Parameters<ReturnType<typeof client.aviation.sigmets>>[0],
) {
  return ['aviation', '/aviation/sigmets/{atsu}/{date}', params, params2] as const
}

export function getAviationSigmetsAtsuDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.aviation.sigmets>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.aviation.sigmets>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.aviation.sigmets>[0],
  params2: Parameters<ReturnType<typeof client.aviation.sigmets>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.aviation.sigmets>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.aviation.sigmets>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAviationSigmetsAtsuDateQueryKey>
  >({
    queryKey: getAviationSigmetsAtsuDateQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aviation
        .sigmets(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAviationSigmetsAtsuDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.aviation.sigmets>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.aviation.sigmets>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.aviation.sigmets>[0],
  params2: () => Parameters<ReturnType<typeof client.aviation.sigmets>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.aviation.sigmets>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAviationSigmetsAtsuDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.aviation.sigmets>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAviationSigmetsAtsuDateQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAviationSigmetsAtsuDateTimeQueryKey(
  params: Parameters<typeof client.aviation.sigmets>[0],
  params2: Parameters<ReturnType<typeof client.aviation.sigmets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.aviation.sigmets>>>[0],
) {
  return ['aviation', '/aviation/sigmets/{atsu}/{date}/{time}', params, params2, params3] as const
}

export function getAviationSigmetsAtsuDateTimeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aviation.sigmets>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aviation.sigmets>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.aviation.sigmets>[0],
  params2: Parameters<ReturnType<typeof client.aviation.sigmets>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.aviation.sigmets>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.aviation.sigmets>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aviation.sigmets>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAviationSigmetsAtsuDateTimeQueryKey>
  >({
    queryKey: getAviationSigmetsAtsuDateTimeQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aviation
        .sigmets(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAviationSigmetsAtsuDateTime<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aviation.sigmets>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aviation.sigmets>>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.aviation.sigmets>[0],
  params2: () => Parameters<ReturnType<typeof client.aviation.sigmets>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.aviation.sigmets>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aviation.sigmets>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAviationSigmetsAtsuDateTimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.aviation.sigmets>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAviationSigmetsAtsuDateTimeQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getGlossaryQueryKey() {
  return ['glossary', '/glossary'] as const
}

export function getGlossaryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.glossary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.glossary.get>>['error'], null>,
>(options?: Parameters<typeof client.glossary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.glossary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGlossaryQueryKey>
  >({
    queryKey: getGlossaryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.glossary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGlossary<
  TData = Extract<Awaited<ReturnType<typeof client.glossary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.glossary.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.glossary.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGlossaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.glossary.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGlossaryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getIconsSetTimeOfDayFirstQueryKey(
  params: Parameters<typeof client.icons>[0],
  params2: Parameters<ReturnType<typeof client.icons>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.icons>>>[0],
) {
  return ['icons', '/icons/{set}/{timeOfDay}/{first}', params, params2, params3] as const
}

export function getIconsSetTimeOfDayFirstQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.icons>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.icons>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.icons>[0],
  params2: Parameters<ReturnType<typeof client.icons>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.icons>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.icons>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.icons>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIconsSetTimeOfDayFirstQueryKey>
  >({
    queryKey: getIconsSetTimeOfDayFirstQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .icons(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIconsSetTimeOfDayFirst<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.icons>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.icons>>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.icons>[0],
  params2: () => Parameters<ReturnType<typeof client.icons>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.icons>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.icons>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIconsSetTimeOfDayFirstQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.icons>>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIconsSetTimeOfDayFirstQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getIconsSetTimeOfDayFirstSecondQueryKey(
  params: Parameters<typeof client.icons>[0],
  params2: Parameters<ReturnType<typeof client.icons>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.icons>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.icons>>>>[0],
) {
  return [
    'icons',
    '/icons/{set}/{timeOfDay}/{first}/{second}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getIconsSetTimeOfDayFirstSecondQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.icons>>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.icons>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.icons>[0],
  params2: Parameters<ReturnType<typeof client.icons>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.icons>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.icons>>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.icons>>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.icons>>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIconsSetTimeOfDayFirstSecondQueryKey>
  >({
    queryKey: getIconsSetTimeOfDayFirstSecondQueryKey(params, params2, params3, params4),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .icons(params)(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIconsSetTimeOfDayFirstSecond<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.icons>>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.icons>>>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.icons>[0],
  params2: () => Parameters<ReturnType<typeof client.icons>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.icons>>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client.icons>>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.icons>>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIconsSetTimeOfDayFirstSecondQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.icons>>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIconsSetTimeOfDayFirstSecondQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getIconsQueryKey() {
  return ['icons', '/icons'] as const
}

export function getIconsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.icons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.icons.get>>['error'], null>,
>(options?: Parameters<typeof client.icons.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.icons.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIconsQueryKey>
  >({
    queryKey: getIconsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.icons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIcons<
  TData = Extract<Awaited<ReturnType<typeof client.icons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.icons.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.icons.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIconsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.icons.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIconsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getThumbnailsSatelliteAreaQueryKey(
  params: Parameters<typeof client.thumbnails.satellite>[0],
) {
  return ['thumbnails', '/thumbnails/satellite/{area}', params] as const
}

export function getThumbnailsSatelliteAreaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.thumbnails.satellite>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.thumbnails.satellite>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.thumbnails.satellite>[0],
  options?: Parameters<ReturnType<typeof client.thumbnails.satellite>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.thumbnails.satellite>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThumbnailsSatelliteAreaQueryKey>
  >({
    queryKey: getThumbnailsSatelliteAreaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.thumbnails
        .satellite(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createThumbnailsSatelliteArea<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.thumbnails.satellite>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.thumbnails.satellite>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.thumbnails.satellite>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.thumbnails.satellite>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getThumbnailsSatelliteAreaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.thumbnails.satellite>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getThumbnailsSatelliteAreaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getStationsStationIdObservationsQueryKey(
  params: Parameters<typeof client.stations>[0],
  options?: Parameters<ReturnType<typeof client.stations>['observations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stations', '/stations/{stationId}/observations', params, keyArgs] as const
}

export function getStationsStationIdObservationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stations>['observations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stations>['observations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stations>[0],
  options?: Parameters<ReturnType<typeof client.stations>['observations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stations>['observations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStationsStationIdObservationsQueryKey>
  >({
    queryKey: getStationsStationIdObservationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stations(params)
        .observations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStationsStationIdObservations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stations>['observations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stations>['observations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.stations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stations>['observations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStationsStationIdObservationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stations>['observations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStationsStationIdObservationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getStationsStationIdObservationsLatestQueryKey(
  params: Parameters<typeof client.stations>[0],
  options?: Parameters<ReturnType<typeof client.stations>['observations']['latest']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stations', '/stations/{stationId}/observations/latest', params, keyArgs] as const
}

export function getStationsStationIdObservationsLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stations>['observations']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.stations>['observations']['latest']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stations>[0],
  options?: Parameters<ReturnType<typeof client.stations>['observations']['latest']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stations>['observations']['latest']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStationsStationIdObservationsLatestQueryKey>
  >({
    queryKey: getStationsStationIdObservationsLatestQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stations(params)
        .observations.latest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStationsStationIdObservationsLatest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stations>['observations']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.stations>['observations']['latest']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.stations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.stations>['observations']['latest']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStationsStationIdObservationsLatestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stations>['observations']['latest']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStationsStationIdObservationsLatestQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getStationsStationIdObservationsTimeQueryKey(
  params: Parameters<typeof client.stations>[0],
  params2: Parameters<ReturnType<typeof client.stations>['observations']>[0],
) {
  return ['stations', '/stations/{stationId}/observations/{time}', params, params2] as const
}

export function getStationsStationIdObservationsTimeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stations>['observations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stations>['observations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stations>[0],
  params2: Parameters<ReturnType<typeof client.stations>['observations']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.stations>['observations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.stations>['observations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStationsStationIdObservationsTimeQueryKey>
  >({
    queryKey: getStationsStationIdObservationsTimeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stations(params)
        .observations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStationsStationIdObservationsTime<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.stations>['observations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stations>['observations']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.stations>[0],
  params2: () => Parameters<ReturnType<typeof client.stations>['observations']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.stations>['observations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStationsStationIdObservationsTimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stations>['observations']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStationsStationIdObservationsTimeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getStationsStationIdTafsQueryKey(params: Parameters<typeof client.stations>[0]) {
  return ['stations', '/stations/{stationId}/tafs', params] as const
}

export function getStationsStationIdTafsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stations>['tafs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stations>['tafs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stations>[0],
  options?: Parameters<ReturnType<typeof client.stations>['tafs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stations>['tafs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStationsStationIdTafsQueryKey>
  >({
    queryKey: getStationsStationIdTafsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stations(params)
        .tafs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStationsStationIdTafs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stations>['tafs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stations>['tafs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.stations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stations>['tafs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStationsStationIdTafsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stations>['tafs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStationsStationIdTafsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getStationsStationIdTafsDateTimeQueryKey(
  params: Parameters<typeof client.stations>[0],
  params2: Parameters<ReturnType<typeof client.stations>['tafs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stations>['tafs']>>[0],
) {
  return ['stations', '/stations/{stationId}/tafs/{date}/{time}', params, params2, params3] as const
}

export function getStationsStationIdTafsDateTimeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stations>['tafs']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stations>['tafs']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stations>[0],
  params2: Parameters<ReturnType<typeof client.stations>['tafs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.stations>['tafs']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stations>['tafs']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stations>['tafs']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStationsStationIdTafsDateTimeQueryKey>
  >({
    queryKey: getStationsStationIdTafsDateTimeQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stations(params)
        .tafs(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStationsStationIdTafsDateTime<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stations>['tafs']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stations>['tafs']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.stations>[0],
  params2: () => Parameters<ReturnType<typeof client.stations>['tafs']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.stations>['tafs']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stations>['tafs']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStationsStationIdTafsDateTimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stations>['tafs']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStationsStationIdTafsDateTimeQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getStationsQueryKey(options?: Parameters<typeof client.stations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stations', '/stations', keyArgs] as const
}

export function getStationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stations.get>>['error'], null>,
>(options?: Parameters<typeof client.stations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStationsQueryKey>
  >({
    queryKey: getStationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStations<
  TData = Extract<Awaited<ReturnType<typeof client.stations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.stations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStationsStationIdQueryKey(params: Parameters<typeof client.stations>[0]) {
  return ['stations', '/stations/{stationId}', params] as const
}

export function getStationsStationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stations>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stations>[0],
  options?: Parameters<ReturnType<typeof client.stations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStationsStationIdQueryKey>
  >({
    queryKey: getStationsStationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStationsStationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stations>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.stations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStationsStationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStationsStationIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getOfficesOfficeIdQueryKey(params: Parameters<typeof client.offices>[0]) {
  return ['offices', '/offices/{officeId}', params] as const
}

export function getOfficesOfficeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.offices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.offices>[0],
  options?: Parameters<ReturnType<typeof client.offices>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.offices>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOfficesOfficeIdQueryKey>
  >({
    queryKey: getOfficesOfficeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOfficesOfficeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.offices>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.offices>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOfficesOfficeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offices>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOfficesOfficeIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getOfficesOfficeIdBriefingQueryKey(params: Parameters<typeof client.offices>[0]) {
  return ['offices', '/offices/{officeId}/briefing', params] as const
}

export function getOfficesOfficeIdBriefingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offices>['briefing']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offices>['briefing']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offices>[0],
  options?: Parameters<ReturnType<typeof client.offices>['briefing']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.offices>['briefing']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfficesOfficeIdBriefingQueryKey>
  >({
    queryKey: getOfficesOfficeIdBriefingQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offices(params)
        .briefing.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOfficesOfficeIdBriefing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offices>['briefing']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offices>['briefing']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.offices>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offices>['briefing']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOfficesOfficeIdBriefingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offices>['briefing']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOfficesOfficeIdBriefingQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOfficesOfficeIdBriefingDownloadLatestQueryKey(
  params: Parameters<typeof client.offices>[0],
) {
  return ['offices', '/offices/{officeId}/briefing/download/latest', params] as const
}

export function getOfficesOfficeIdBriefingDownloadLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offices>['briefing']['download']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offices>['briefing']['download']['latest']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offices>[0],
  options?: Parameters<
    ReturnType<typeof client.offices>['briefing']['download']['latest']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.offices>['briefing']['download']['latest']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfficesOfficeIdBriefingDownloadLatestQueryKey>
  >({
    queryKey: getOfficesOfficeIdBriefingDownloadLatestQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offices(params)
        .briefing.download.latest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOfficesOfficeIdBriefingDownloadLatest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offices>['briefing']['download']['latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offices>['briefing']['download']['latest']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.offices>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.offices>['briefing']['download']['latest']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOfficesOfficeIdBriefingDownloadLatestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.offices>['briefing']['download']['latest']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOfficesOfficeIdBriefingDownloadLatestQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOfficesOfficeIdBriefingDownloadBriefingIdQueryKey(
  params: Parameters<typeof client.offices>[0],
  params2: Parameters<ReturnType<typeof client.offices>['briefing']['download']>[0],
) {
  return ['offices', '/offices/{officeId}/briefing/download/{briefingId}', params, params2] as const
}

export function getOfficesOfficeIdBriefingDownloadBriefingIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offices>['briefing']['download']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offices>['briefing']['download']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offices>[0],
  params2: Parameters<ReturnType<typeof client.offices>['briefing']['download']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.offices>['briefing']['download']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.offices>['briefing']['download']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfficesOfficeIdBriefingDownloadBriefingIdQueryKey>
  >({
    queryKey: getOfficesOfficeIdBriefingDownloadBriefingIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offices(params)
        .briefing.download(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOfficesOfficeIdBriefingDownloadBriefingId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offices>['briefing']['download']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offices>['briefing']['download']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.offices>[0],
  params2: () => Parameters<ReturnType<typeof client.offices>['briefing']['download']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.offices>['briefing']['download']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOfficesOfficeIdBriefingDownloadBriefingIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offices>['briefing']['download']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOfficesOfficeIdBriefingDownloadBriefingIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOfficesOfficeIdHeadlinesHeadlineIdQueryKey(
  params: Parameters<typeof client.offices>[0],
  params2: Parameters<ReturnType<typeof client.offices>['headlines']>[0],
) {
  return ['offices', '/offices/{officeId}/headlines/{headlineId}', params, params2] as const
}

export function getOfficesOfficeIdHeadlinesHeadlineIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.offices>['headlines']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.offices>['headlines']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offices>[0],
  params2: Parameters<ReturnType<typeof client.offices>['headlines']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.offices>['headlines']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.offices>['headlines']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfficesOfficeIdHeadlinesHeadlineIdQueryKey>
  >({
    queryKey: getOfficesOfficeIdHeadlinesHeadlineIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offices(params)
        .headlines(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOfficesOfficeIdHeadlinesHeadlineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.offices>['headlines']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.offices>['headlines']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.offices>[0],
  params2: () => Parameters<ReturnType<typeof client.offices>['headlines']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.offices>['headlines']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOfficesOfficeIdHeadlinesHeadlineIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.offices>['headlines']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOfficesOfficeIdHeadlinesHeadlineIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOfficesOfficeIdHeadlinesQueryKey(params: Parameters<typeof client.offices>[0]) {
  return ['offices', '/offices/{officeId}/headlines', params] as const
}

export function getOfficesOfficeIdHeadlinesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offices>['headlines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offices>['headlines']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offices>[0],
  options?: Parameters<ReturnType<typeof client.offices>['headlines']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.offices>['headlines']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfficesOfficeIdHeadlinesQueryKey>
  >({
    queryKey: getOfficesOfficeIdHeadlinesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offices(params)
        .headlines.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOfficesOfficeIdHeadlines<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offices>['headlines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offices>['headlines']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.offices>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offices>['headlines']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOfficesOfficeIdHeadlinesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offices>['headlines']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOfficesOfficeIdHeadlinesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOfficesOfficeIdWeatherstoriesQueryKey(
  params: Parameters<typeof client.offices>[0],
) {
  return ['offices', '/offices/{officeId}/weatherstories', params] as const
}

export function getOfficesOfficeIdWeatherstoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offices>['weatherstories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offices>['weatherstories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offices>[0],
  options?: Parameters<ReturnType<typeof client.offices>['weatherstories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.offices>['weatherstories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfficesOfficeIdWeatherstoriesQueryKey>
  >({
    queryKey: getOfficesOfficeIdWeatherstoriesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offices(params)
        .weatherstories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOfficesOfficeIdWeatherstories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offices>['weatherstories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offices>['weatherstories']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.offices>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offices>['weatherstories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOfficesOfficeIdWeatherstoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offices>['weatherstories']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOfficesOfficeIdWeatherstoriesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOfficesOfficeIdWeatherstoriesDownloadImageIdQueryKey(
  params: Parameters<typeof client.offices>[0],
  params2: Parameters<ReturnType<typeof client.offices>['weatherstories']['download']>[0],
) {
  return [
    'offices',
    '/offices/{officeId}/weatherstories/download/{imageId}',
    params,
    params2,
  ] as const
}

export function getOfficesOfficeIdWeatherstoriesDownloadImageIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offices>['weatherstories']['download']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offices>['weatherstories']['download']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offices>[0],
  params2: Parameters<ReturnType<typeof client.offices>['weatherstories']['download']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.offices>['weatherstories']['download']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.offices>['weatherstories']['download']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfficesOfficeIdWeatherstoriesDownloadImageIdQueryKey>
  >({
    queryKey: getOfficesOfficeIdWeatherstoriesDownloadImageIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offices(params)
        .weatherstories.download(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOfficesOfficeIdWeatherstoriesDownloadImageId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offices>['weatherstories']['download']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offices>['weatherstories']['download']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.offices>[0],
  params2: () => Parameters<ReturnType<typeof client.offices>['weatherstories']['download']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.offices>['weatherstories']['download']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOfficesOfficeIdWeatherstoriesDownloadImageIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offices>['weatherstories']['download']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOfficesOfficeIdWeatherstoriesDownloadImageIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRadarServersQueryKey(options?: Parameters<typeof client.radar.servers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['radar', '/radar/servers', keyArgs] as const
}

export function getRadarServersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.radar.servers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.radar.servers.get>>['error'], null>,
>(options?: Parameters<typeof client.radar.servers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.radar.servers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRadarServersQueryKey>
  >({
    queryKey: getRadarServersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.radar.servers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRadarServers<
  TData = Extract<Awaited<ReturnType<typeof client.radar.servers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.radar.servers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.radar.servers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRadarServersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.radar.servers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRadarServersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRadarServersIdQueryKey(
  params: Parameters<typeof client.radar.servers>[0],
  options?: Parameters<ReturnType<typeof client.radar.servers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['radar', '/radar/servers/{id}', params, keyArgs] as const
}

export function getRadarServersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.radar.servers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.radar.servers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.radar.servers>[0],
  options?: Parameters<ReturnType<typeof client.radar.servers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.radar.servers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRadarServersIdQueryKey>
  >({
    queryKey: getRadarServersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.radar
        .servers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRadarServersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.radar.servers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.radar.servers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.radar.servers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.radar.servers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRadarServersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.radar.servers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRadarServersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getRadarSpgdsQueryKey(options?: Parameters<typeof client.radar.spgds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['radar', '/radar/spgds', keyArgs] as const
}

export function getRadarSpgdsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.radar.spgds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.radar.spgds.get>>['error'], null>,
>(options?: Parameters<typeof client.radar.spgds.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.radar.spgds.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRadarSpgdsQueryKey>
  >({
    queryKey: getRadarSpgdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.radar.spgds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRadarSpgds<
  TData = Extract<Awaited<ReturnType<typeof client.radar.spgds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.radar.spgds.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.radar.spgds.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRadarSpgdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.radar.spgds.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRadarSpgdsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRadarStationsQueryKey(
  options?: Parameters<typeof client.radar.stations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['radar', '/radar/stations', keyArgs] as const
}

export function getRadarStationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.radar.stations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.radar.stations.get>>['error'], null>,
>(options?: Parameters<typeof client.radar.stations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.radar.stations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRadarStationsQueryKey>
  >({
    queryKey: getRadarStationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.radar.stations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRadarStations<
  TData = Extract<Awaited<ReturnType<typeof client.radar.stations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.radar.stations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.radar.stations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRadarStationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.radar.stations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRadarStationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRadarStationsStationIdQueryKey(
  params: Parameters<typeof client.radar.stations>[0],
  options?: Parameters<ReturnType<typeof client.radar.stations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['radar', '/radar/stations/{stationId}', params, keyArgs] as const
}

export function getRadarStationsStationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.radar.stations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.radar.stations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.radar.stations>[0],
  options?: Parameters<ReturnType<typeof client.radar.stations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.radar.stations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRadarStationsStationIdQueryKey>
  >({
    queryKey: getRadarStationsStationIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.radar
        .stations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRadarStationsStationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.radar.stations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.radar.stations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.radar.stations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.radar.stations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRadarStationsStationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.radar.stations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRadarStationsStationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRadarStationsStationIdAlarmsQueryKey(
  params: Parameters<typeof client.radar.stations>[0],
) {
  return ['radar', '/radar/stations/{stationId}/alarms', params] as const
}

export function getRadarStationsStationIdAlarmsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.radar.stations>['alarms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.radar.stations>['alarms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.radar.stations>[0],
  options?: Parameters<ReturnType<typeof client.radar.stations>['alarms']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.radar.stations>['alarms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRadarStationsStationIdAlarmsQueryKey>
  >({
    queryKey: getRadarStationsStationIdAlarmsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.radar
        .stations(params)
        .alarms.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRadarStationsStationIdAlarms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.radar.stations>['alarms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.radar.stations>['alarms']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.radar.stations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.radar.stations>['alarms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRadarStationsStationIdAlarmsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.radar.stations>['alarms']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRadarStationsStationIdAlarmsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRadarQueuesHostQueryKey(
  params: Parameters<typeof client.radar.queues>[0],
  options?: Parameters<ReturnType<typeof client.radar.queues>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['radar', '/radar/queues/{host}', params, keyArgs] as const
}

export function getRadarQueuesHostQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.radar.queues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.radar.queues>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.radar.queues>[0],
  options?: Parameters<ReturnType<typeof client.radar.queues>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.radar.queues>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRadarQueuesHostQueryKey>
  >({
    queryKey: getRadarQueuesHostQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.radar
        .queues(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRadarQueuesHost<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.radar.queues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.radar.queues>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.radar.queues>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.radar.queues>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRadarQueuesHostQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.radar.queues>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRadarQueuesHostQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getRadarProfilersStationIdQueryKey(
  params: Parameters<typeof client.radar.profilers>[0],
  options?: Parameters<ReturnType<typeof client.radar.profilers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['radar', '/radar/profilers/{stationId}', params, keyArgs] as const
}

export function getRadarProfilersStationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.radar.profilers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.radar.profilers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.radar.profilers>[0],
  options?: Parameters<ReturnType<typeof client.radar.profilers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.radar.profilers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRadarProfilersStationIdQueryKey>
  >({
    queryKey: getRadarProfilersStationIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.radar
        .profilers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRadarProfilersStationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.radar.profilers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.radar.profilers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.radar.profilers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.radar.profilers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRadarProfilersStationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.radar.profilers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRadarProfilersStationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRadioQueryKey() {
  return ['radio', '/radio'] as const
}

export function getRadioQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.radio.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.radio.get>>['error'], null>,
>(options?: Parameters<typeof client.radio.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.radio.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRadioQueryKey>
  >({
    queryKey: getRadioQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.radio.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRadio<
  TData = Extract<Awaited<ReturnType<typeof client.radio.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.radio.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.radio.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRadioQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.radio.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRadioQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRadioCallSignQueryKey(params: Parameters<typeof client.radio>[0]) {
  return ['radio', '/radio/{callSign}', params] as const
}

export function getRadioCallSignQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.radio>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.radio>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.radio>[0],
  options?: Parameters<ReturnType<typeof client.radio>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.radio>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRadioCallSignQueryKey>
  >({
    queryKey: getRadioCallSignQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .radio(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRadioCallSign<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.radio>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.radio>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.radio>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.radio>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRadioCallSignQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.radio>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRadioCallSignQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getRadioCallSignBroadcastQueryKey(params: Parameters<typeof client.radio>[0]) {
  return ['radio', '/radio/{callSign}/broadcast', params] as const
}

export function getRadioCallSignBroadcastQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.radio>['broadcast']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.radio>['broadcast']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.radio>[0],
  options?: Parameters<ReturnType<typeof client.radio>['broadcast']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.radio>['broadcast']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRadioCallSignBroadcastQueryKey>
  >({
    queryKey: getRadioCallSignBroadcastQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .radio(params)
        .broadcast.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRadioCallSignBroadcast<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.radio>['broadcast']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.radio>['broadcast']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.radio>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.radio>['broadcast']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRadioCallSignBroadcastQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.radio>['broadcast']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRadioCallSignBroadcastQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getProductsQueryKey(options?: Parameters<typeof client.products.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['products', '/products', keyArgs] as const
}

export function getProductsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(options?: Parameters<typeof client.products.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProductsQueryKey>
  >({
    queryKey: getProductsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProducts<
  TData = Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProductsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProductsLocationsQueryKey() {
  return ['products', '/products/locations'] as const
}

export function getProductsLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.products.locations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.locations.get>>['error'], null>,
>(options?: Parameters<typeof client.products.locations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.products.locations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProductsLocationsQueryKey>
  >({
    queryKey: getProductsLocationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products.locations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProductsLocations<
  TData = Extract<
    Awaited<ReturnType<typeof client.products.locations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.locations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.products.locations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProductsLocationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.locations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductsLocationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProductsTypesQueryKey() {
  return ['products', '/products/types'] as const
}

export function getProductsTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.products.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.types.get>>['error'], null>,
>(options?: Parameters<typeof client.products.types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.products.types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProductsTypesQueryKey>
  >({
    queryKey: getProductsTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProductsTypes<
  TData = Extract<Awaited<ReturnType<typeof client.products.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.types.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.products.types.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProductsTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.types.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductsTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProductsProductIdQueryKey(params: Parameters<typeof client.products>[0]) {
  return ['products', '/products/{productId}', params] as const
}

export function getProductsProductIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.products>[0],
  options?: Parameters<ReturnType<typeof client.products>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductsProductIdQueryKey>
  >({
    queryKey: getProductsProductIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .products(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProductsProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.products>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProductsProductIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductsProductIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getProductsTypesTypeIdQueryKey(
  params: Parameters<typeof client.products.types>[0],
) {
  return ['products', '/products/types/{typeId}', params] as const
}

export function getProductsTypesTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products.types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products.types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.products.types>[0],
  options?: Parameters<ReturnType<typeof client.products.types>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.products.types>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductsTypesTypeIdQueryKey>
  >({
    queryKey: getProductsTypesTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products
        .types(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProductsTypesTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products.types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products.types>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.products.types>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products.types>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProductsTypesTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products.types>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProductsTypesTypeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getProductsTypesTypeIdLocationsQueryKey(
  params: Parameters<typeof client.products.types>[0],
) {
  return ['products', '/products/types/{typeId}/locations', params] as const
}

export function getProductsTypesTypeIdLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products.types>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products.types>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.products.types>[0],
  options?: Parameters<ReturnType<typeof client.products.types>['locations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.products.types>['locations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductsTypesTypeIdLocationsQueryKey>
  >({
    queryKey: getProductsTypesTypeIdLocationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products
        .types(params)
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProductsTypesTypeIdLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products.types>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products.types>['locations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.products.types>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products.types>['locations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProductsTypesTypeIdLocationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products.types>['locations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProductsTypesTypeIdLocationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getProductsLocationsLocationIdTypesQueryKey(
  params: Parameters<typeof client.products.locations>[0],
) {
  return ['products', '/products/locations/{locationId}/types', params] as const
}

export function getProductsLocationsLocationIdTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products.locations>['types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products.locations>['types']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.products.locations>[0],
  options?: Parameters<ReturnType<typeof client.products.locations>['types']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.products.locations>['types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductsLocationsLocationIdTypesQueryKey>
  >({
    queryKey: getProductsLocationsLocationIdTypesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products
        .locations(params)
        .types.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProductsLocationsLocationIdTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products.locations>['types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products.locations>['types']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.products.locations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products.locations>['types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProductsLocationsLocationIdTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products.locations>['types']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProductsLocationsLocationIdTypesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getProductsTypesTypeIdLocationsLocationIdQueryKey(
  params: Parameters<typeof client.products.types>[0],
  params2: Parameters<ReturnType<typeof client.products.types>['locations']>[0],
) {
  return ['products', '/products/types/{typeId}/locations/{locationId}', params, params2] as const
}

export function getProductsTypesTypeIdLocationsLocationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.products.types>['locations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.products.types>['locations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.products.types>[0],
  params2: Parameters<ReturnType<typeof client.products.types>['locations']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.products.types>['locations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.products.types>['locations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductsTypesTypeIdLocationsLocationIdQueryKey>
  >({
    queryKey: getProductsTypesTypeIdLocationsLocationIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products
        .types(params)
        .locations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProductsTypesTypeIdLocationsLocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.products.types>['locations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.products.types>['locations']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.products.types>[0],
  params2: () => Parameters<ReturnType<typeof client.products.types>['locations']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.products.types>['locations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProductsTypesTypeIdLocationsLocationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.products.types>['locations']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProductsTypesTypeIdLocationsLocationIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getProductsTypesTypeIdLocationsLocationIdLatestQueryKey(
  params: Parameters<typeof client.products.types>[0],
  params2: Parameters<ReturnType<typeof client.products.types>['locations']>[0],
) {
  return [
    'products',
    '/products/types/{typeId}/locations/{locationId}/latest',
    params,
    params2,
  ] as const
}

export function getProductsTypesTypeIdLocationsLocationIdLatestQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.products.types>['locations']>['latest']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.products.types>['locations']>['latest']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.products.types>[0],
  params2: Parameters<ReturnType<typeof client.products.types>['locations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.products.types>['locations']>['latest']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.products.types>['locations']>['latest']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductsTypesTypeIdLocationsLocationIdLatestQueryKey>
  >({
    queryKey: getProductsTypesTypeIdLocationsLocationIdLatestQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products
        .types(params)
        .locations(params2)
        .latest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProductsTypesTypeIdLocationsLocationIdLatest<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.products.types>['locations']>['latest']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.products.types>['locations']>['latest']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.products.types>[0],
  params2: () => Parameters<ReturnType<typeof client.products.types>['locations']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.products.types>['locations']>['latest']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProductsTypesTypeIdLocationsLocationIdLatestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.products.types>['locations']>['latest']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProductsTypesTypeIdLocationsLocationIdLatestQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getZonesQueryKey(options?: Parameters<typeof client.zones.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['zones', '/zones', keyArgs] as const
}

export function getZonesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.zones.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.zones.get>>['error'], null>,
>(options?: Parameters<typeof client.zones.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.zones.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getZonesQueryKey>
  >({
    queryKey: getZonesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.zones.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createZones<
  TData = Extract<Awaited<ReturnType<typeof client.zones.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.zones.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.zones.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getZonesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.zones.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getZonesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getZonesTypeQueryKey(
  params: Parameters<typeof client.zones>[0],
  options?: Parameters<ReturnType<typeof client.zones>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['zones', '/zones/{type}', params, keyArgs] as const
}

export function getZonesTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.zones>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.zones>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.zones>[0],
  options?: Parameters<ReturnType<typeof client.zones>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.zones>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getZonesTypeQueryKey>
  >({
    queryKey: getZonesTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .zones(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createZonesType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.zones>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.zones>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.zones>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.zones>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getZonesTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.zones>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getZonesTypeQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getZonesTypeZoneIdQueryKey(
  params: Parameters<typeof client.zones>[0],
  params2: Parameters<ReturnType<typeof client.zones>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.zones>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['zones', '/zones/{type}/{zoneId}', params, params2, keyArgs] as const
}

export function getZonesTypeZoneIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.zones>[0],
  params2: Parameters<ReturnType<typeof client.zones>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.zones>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getZonesTypeZoneIdQueryKey>
  >({
    queryKey: getZonesTypeZoneIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .zones(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createZonesTypeZoneId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.zones>[0],
  params2: () => Parameters<ReturnType<typeof client.zones>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getZonesTypeZoneIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.zones>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getZonesTypeZoneIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getZonesTypeZoneIdForecastQueryKey(
  params: Parameters<typeof client.zones>[0],
  params2: Parameters<ReturnType<typeof client.zones>>[0],
) {
  return ['zones', '/zones/{type}/{zoneId}/forecast', params, params2] as const
}

export function getZonesTypeZoneIdForecastQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['forecast']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['forecast']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.zones>[0],
  params2: Parameters<ReturnType<typeof client.zones>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.zones>>['forecast']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['forecast']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getZonesTypeZoneIdForecastQueryKey>
  >({
    queryKey: getZonesTypeZoneIdForecastQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .zones(params)(params2)
        .forecast.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createZonesTypeZoneIdForecast<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['forecast']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['forecast']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.zones>[0],
  params2: () => Parameters<ReturnType<typeof client.zones>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['forecast']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getZonesTypeZoneIdForecastQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.zones>>['forecast']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getZonesTypeZoneIdForecastQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getZonesTypeZoneIdRadioQueryKey(
  params: Parameters<typeof client.zones>[0],
  params2: Parameters<ReturnType<typeof client.zones>>[0],
) {
  return ['zones', '/zones/{type}/{zoneId}/radio', params, params2] as const
}

export function getZonesTypeZoneIdRadioQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['radio']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['radio']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.zones>[0],
  params2: Parameters<ReturnType<typeof client.zones>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.zones>>['radio']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['radio']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getZonesTypeZoneIdRadioQueryKey>
  >({
    queryKey: getZonesTypeZoneIdRadioQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .zones(params)(params2)
        .radio.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createZonesTypeZoneIdRadio<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['radio']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['radio']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.zones>[0],
  params2: () => Parameters<ReturnType<typeof client.zones>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['radio']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getZonesTypeZoneIdRadioQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.zones>>['radio']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getZonesTypeZoneIdRadioQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getZonesForecastZoneIdObservationsQueryKey(
  params: Parameters<typeof client.zones.forecast>[0],
  options?: Parameters<ReturnType<typeof client.zones.forecast>['observations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['zones', '/zones/forecast/{zoneId}/observations', params, keyArgs] as const
}

export function getZonesForecastZoneIdObservationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.zones.forecast>['observations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.zones.forecast>['observations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.zones.forecast>[0],
  options?: Parameters<ReturnType<typeof client.zones.forecast>['observations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.zones.forecast>['observations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getZonesForecastZoneIdObservationsQueryKey>
  >({
    queryKey: getZonesForecastZoneIdObservationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.zones
        .forecast(params)
        .observations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createZonesForecastZoneIdObservations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.zones.forecast>['observations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.zones.forecast>['observations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.zones.forecast>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.zones.forecast>['observations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getZonesForecastZoneIdObservationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.zones.forecast>['observations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getZonesForecastZoneIdObservationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getZonesForecastZoneIdStationsQueryKey(
  params: Parameters<typeof client.zones.forecast>[0],
) {
  return ['zones', '/zones/forecast/{zoneId}/stations', params] as const
}

export function getZonesForecastZoneIdStationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.zones.forecast>['stations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.zones.forecast>['stations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.zones.forecast>[0],
  options?: Parameters<ReturnType<typeof client.zones.forecast>['stations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.zones.forecast>['stations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getZonesForecastZoneIdStationsQueryKey>
  >({
    queryKey: getZonesForecastZoneIdStationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.zones
        .forecast(params)
        .stations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createZonesForecastZoneIdStations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.zones.forecast>['stations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.zones.forecast>['stations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.zones.forecast>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.zones.forecast>['stations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getZonesForecastZoneIdStationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.zones.forecast>['stations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getZonesForecastZoneIdStationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
