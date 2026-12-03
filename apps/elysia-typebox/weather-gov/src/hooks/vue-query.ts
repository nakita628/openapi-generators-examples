import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getAlertsQueryOptions(options?: Parameters<typeof client.alerts.get>[0]) {
  return {
    queryKey: getAlertsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.alerts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAlerts<
  TData = Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.alerts.get>>, { error: null }>['data'],
          ReturnType<typeof getAlertsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alerts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAlertsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.alerts.get({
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

export function getAlertsActiveQueryKey(options?: Parameters<typeof client.alerts.active.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['alerts', '/alerts/active', keyArgs] as const
}

export function getAlertsActiveQueryOptions(
  options?: Parameters<typeof client.alerts.active.get>[0],
) {
  return {
    queryKey: getAlertsActiveQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.alerts.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAlertsActive<
  TData = Extract<Awaited<ReturnType<typeof client.alerts.active.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.active.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.alerts.active.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.alerts.active.get>>, { error: null }>['data'],
          ReturnType<typeof getAlertsActiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alerts.active.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAlertsActiveQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.alerts.active.get({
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

export function getAlertsActiveCountQueryKey() {
  return ['alerts', '/alerts/active/count'] as const
}

export function getAlertsActiveCountQueryOptions(
  options?: Parameters<typeof client.alerts.active.count.get>[0],
) {
  return {
    queryKey: getAlertsActiveCountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.alerts.active.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAlertsActiveCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.alerts.active.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.active.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.alerts.active.count.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.alerts.active.count.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAlertsActiveCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alerts.active.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAlertsActiveCountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.alerts.active.count.get({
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

export function getAlertsActiveZoneZoneIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.alerts.active.zone>[0]>,
) {
  return ['alerts', '/alerts/active/zone/{zoneId}', toValue(params)] as const
}

export function getAlertsActiveZoneZoneIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.alerts.active.zone>[0]>,
  options?: Parameters<ReturnType<typeof client.alerts.active.zone>['get']>[0],
) {
  return {
    queryKey: computed(() => getAlertsActiveZoneZoneIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.alerts.active
        .zone(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAlertsActiveZoneZoneId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts.active.zone>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts.active.zone>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.alerts.active.zone>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.alerts.active.zone>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.alerts.active.zone>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAlertsActiveZoneZoneIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.alerts.active.zone>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAlertsActiveZoneZoneIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.alerts.active
          .zone(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAlertsActiveAreaAreaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.alerts.active.area>[0]>,
) {
  return ['alerts', '/alerts/active/area/{area}', toValue(params)] as const
}

export function getAlertsActiveAreaAreaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.alerts.active.area>[0]>,
  options?: Parameters<ReturnType<typeof client.alerts.active.area>['get']>[0],
) {
  return {
    queryKey: computed(() => getAlertsActiveAreaAreaQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.alerts.active
        .area(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAlertsActiveAreaArea<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts.active.area>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts.active.area>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.alerts.active.area>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.alerts.active.area>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.alerts.active.area>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAlertsActiveAreaAreaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.alerts.active.area>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAlertsActiveAreaAreaQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.alerts.active
          .area(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAlertsActiveRegionRegionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.alerts.active.region>[0]>,
) {
  return ['alerts', '/alerts/active/region/{region}', toValue(params)] as const
}

export function getAlertsActiveRegionRegionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.alerts.active.region>[0]>,
  options?: Parameters<ReturnType<typeof client.alerts.active.region>['get']>[0],
) {
  return {
    queryKey: computed(() => getAlertsActiveRegionRegionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.alerts.active
        .region(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAlertsActiveRegionRegion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts.active.region>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alerts.active.region>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.alerts.active.region>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.alerts.active.region>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.alerts.active.region>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAlertsActiveRegionRegionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.alerts.active.region>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAlertsActiveRegionRegionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.alerts.active
          .region(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAlertsTypesQueryKey() {
  return ['alerts', '/alerts/types'] as const
}

export function getAlertsTypesQueryOptions(
  options?: Parameters<typeof client.alerts.types.get>[0],
) {
  return {
    queryKey: getAlertsTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.alerts.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAlertsTypes<
  TData = Extract<Awaited<ReturnType<typeof client.alerts.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.alerts.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.alerts.types.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.alerts.types.get>>, { error: null }>['data'],
          ReturnType<typeof getAlertsTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alerts.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAlertsTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.alerts.types.get({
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

export function getAlertsIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.alerts>[0]>) {
  return ['alerts', '/alerts/{id}', toValue(params)] as const
}

export function getAlertsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.alerts>[0]>,
  options?: Parameters<ReturnType<typeof client.alerts>['get']>[0],
) {
  return {
    queryKey: computed(() => getAlertsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .alerts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAlertsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.alerts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.alerts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAlertsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.alerts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAlertsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .alerts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAviationCwsusCwsuIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.aviation.cwsus>[0]>,
) {
  return ['aviation', '/aviation/cwsus/{cwsuId}', toValue(params)] as const
}

export function getAviationCwsusCwsuIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.aviation.cwsus>[0]>,
  options?: Parameters<ReturnType<typeof client.aviation.cwsus>['get']>[0],
) {
  return {
    queryKey: computed(() => getAviationCwsusCwsuIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aviation
        .cwsus(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAviationCwsusCwsuId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aviation.cwsus>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aviation.cwsus>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.aviation.cwsus>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.aviation.cwsus>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.aviation.cwsus>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAviationCwsusCwsuIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.aviation.cwsus>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAviationCwsusCwsuIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aviation
          .cwsus(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAviationCwsusCwsuIdCwasQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.aviation.cwsus>[0]>,
) {
  return ['aviation', '/aviation/cwsus/{cwsuId}/cwas', toValue(params)] as const
}

export function getAviationCwsusCwsuIdCwasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.aviation.cwsus>[0]>,
  options?: Parameters<ReturnType<typeof client.aviation.cwsus>['cwas']['get']>[0],
) {
  return {
    queryKey: computed(() => getAviationCwsusCwsuIdCwasQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aviation
        .cwsus(toValue(params))
        .cwas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAviationCwsusCwsuIdCwas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.aviation.cwsus>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAviationCwsusCwsuIdCwasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.aviation.cwsus>['cwas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAviationCwsusCwsuIdCwasQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aviation
          .cwsus(toValue(params))
          .cwas.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAviationCwsusCwsuIdCwasDateSequenceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.aviation.cwsus>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.aviation.cwsus>['cwas']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']>>[0]
  >,
) {
  return [
    'aviation',
    '/aviation/cwsus/{cwsuId}/cwas/{date}/{sequence}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAviationCwsusCwsuIdCwasDateSequenceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.aviation.cwsus>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.aviation.cwsus>['cwas']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAviationCwsusCwsuIdCwasDateSequenceQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aviation
        .cwsus(toValue(params))
        .cwas(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAviationCwsusCwsuIdCwasDateSequence<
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
  params: MaybeRefOrGetter<Parameters<typeof client.aviation.cwsus>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.aviation.cwsus>['cwas']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAviationCwsusCwsuIdCwasDateSequenceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.aviation.cwsus>['cwas']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAviationCwsusCwsuIdCwasDateSequenceQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aviation
          .cwsus(toValue(params))
          .cwas(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAviationSigmetsQueryKey(
  options?: Parameters<typeof client.aviation.sigmets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aviation', '/aviation/sigmets', keyArgs] as const
}

export function getAviationSigmetsQueryOptions(
  options?: Parameters<typeof client.aviation.sigmets.get>[0],
) {
  return {
    queryKey: getAviationSigmetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aviation.sigmets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAviationSigmets<
  TData = Extract<Awaited<ReturnType<typeof client.aviation.sigmets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aviation.sigmets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.aviation.sigmets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.aviation.sigmets.get>>, { error: null }>['data'],
          ReturnType<typeof getAviationSigmetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aviation.sigmets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAviationSigmetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aviation.sigmets.get({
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

export function getAviationSigmetsAtsuQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.aviation.sigmets>[0]>,
) {
  return ['aviation', '/aviation/sigmets/{atsu}', toValue(params)] as const
}

export function getAviationSigmetsAtsuQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.aviation.sigmets>[0]>,
  options?: Parameters<ReturnType<typeof client.aviation.sigmets>['get']>[0],
) {
  return {
    queryKey: computed(() => getAviationSigmetsAtsuQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aviation
        .sigmets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAviationSigmetsAtsu<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aviation.sigmets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aviation.sigmets>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.aviation.sigmets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.aviation.sigmets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.aviation.sigmets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAviationSigmetsAtsuQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.aviation.sigmets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAviationSigmetsAtsuQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aviation
          .sigmets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAviationSigmetsAtsuDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.aviation.sigmets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.aviation.sigmets>>[0]>,
) {
  return ['aviation', '/aviation/sigmets/{atsu}/{date}', toValue(params), toValue(params2)] as const
}

export function getAviationSigmetsAtsuDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.aviation.sigmets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.aviation.sigmets>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.aviation.sigmets>>['get']>[0],
) {
  return {
    queryKey: computed(() => getAviationSigmetsAtsuDateQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aviation
        .sigmets(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAviationSigmetsAtsuDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.aviation.sigmets>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.aviation.sigmets>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.aviation.sigmets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.aviation.sigmets>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.aviation.sigmets>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.aviation.sigmets>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAviationSigmetsAtsuDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.aviation.sigmets>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAviationSigmetsAtsuDateQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aviation
          .sigmets(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAviationSigmetsAtsuDateTimeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.aviation.sigmets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.aviation.sigmets>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.aviation.sigmets>>>[0]>,
) {
  return [
    'aviation',
    '/aviation/sigmets/{atsu}/{date}/{time}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAviationSigmetsAtsuDateTimeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.aviation.sigmets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.aviation.sigmets>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.aviation.sigmets>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.aviation.sigmets>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAviationSigmetsAtsuDateTimeQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aviation
        .sigmets(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAviationSigmetsAtsuDateTime<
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
  params: MaybeRefOrGetter<Parameters<typeof client.aviation.sigmets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.aviation.sigmets>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.aviation.sigmets>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aviation.sigmets>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aviation.sigmets>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAviationSigmetsAtsuDateTimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.aviation.sigmets>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAviationSigmetsAtsuDateTimeQueryKey(params, params2, params3)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aviation
          .sigmets(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGlossaryQueryKey() {
  return ['glossary', '/glossary'] as const
}

export function getGlossaryQueryOptions(options?: Parameters<typeof client.glossary.get>[0]) {
  return {
    queryKey: getGlossaryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.glossary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGlossary<
  TData = Extract<Awaited<ReturnType<typeof client.glossary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.glossary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.glossary.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.glossary.get>>, { error: null }>['data'],
          ReturnType<typeof getGlossaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.glossary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGlossaryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.glossary.get({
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

export function getIconsSetTimeOfDayFirstQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.icons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.icons>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.icons>>>[0]>,
) {
  return [
    'icons',
    '/icons/{set}/{timeOfDay}/{first}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getIconsSetTimeOfDayFirstQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.icons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.icons>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.icons>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.icons>>>['get']>[0],
) {
  return {
    queryKey: computed(() => getIconsSetTimeOfDayFirstQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .icons(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIconsSetTimeOfDayFirst<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.icons>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.icons>>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.icons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.icons>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.icons>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.icons>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.icons>>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIconsSetTimeOfDayFirstQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.icons>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIconsSetTimeOfDayFirstQueryKey(params, params2, params3)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .icons(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIconsSetTimeOfDayFirstSecondQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.icons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.icons>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.icons>>>[0]>,
  params4: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<ReturnType<typeof client.icons>>>>[0]>,
) {
  return [
    'icons',
    '/icons/{set}/{timeOfDay}/{first}/{second}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getIconsSetTimeOfDayFirstSecondQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.icons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.icons>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.icons>>>[0]>,
  params4: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<ReturnType<typeof client.icons>>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.icons>>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getIconsSetTimeOfDayFirstSecondQueryKey(params, params2, params3, params4),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .icons(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIconsSetTimeOfDayFirstSecond<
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
  params: MaybeRefOrGetter<Parameters<typeof client.icons>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.icons>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.icons>>>[0]>,
  params4: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<ReturnType<typeof client.icons>>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.icons>>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.icons>>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIconsSetTimeOfDayFirstSecondQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.icons>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getIconsSetTimeOfDayFirstSecondQueryKey(params, params2, params3, params4),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .icons(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIconsQueryKey() {
  return ['icons', '/icons'] as const
}

export function getIconsQueryOptions(options?: Parameters<typeof client.icons.get>[0]) {
  return {
    queryKey: getIconsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.icons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIcons<
  TData = Extract<Awaited<ReturnType<typeof client.icons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.icons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.icons.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.icons.get>>, { error: null }>['data'],
          ReturnType<typeof getIconsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.icons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIconsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.icons.get({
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

export function getThumbnailsSatelliteAreaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.thumbnails.satellite>[0]>,
) {
  return ['thumbnails', '/thumbnails/satellite/{area}', toValue(params)] as const
}

export function getThumbnailsSatelliteAreaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.thumbnails.satellite>[0]>,
  options?: Parameters<ReturnType<typeof client.thumbnails.satellite>['get']>[0],
) {
  return {
    queryKey: computed(() => getThumbnailsSatelliteAreaQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.thumbnails
        .satellite(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useThumbnailsSatelliteArea<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.thumbnails.satellite>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.thumbnails.satellite>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.thumbnails.satellite>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.thumbnails.satellite>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.thumbnails.satellite>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getThumbnailsSatelliteAreaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.thumbnails.satellite>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getThumbnailsSatelliteAreaQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.thumbnails
          .satellite(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStationsStationIdObservationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stations>[0]>,
  options?: Parameters<ReturnType<typeof client.stations>['observations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stations', '/stations/{stationId}/observations', toValue(params), keyArgs] as const
}

export function getStationsStationIdObservationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stations>[0]>,
  options?: Parameters<ReturnType<typeof client.stations>['observations']['get']>[0],
) {
  return {
    queryKey: computed(() => getStationsStationIdObservationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .stations(toValue(params))
        .observations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStationsStationIdObservations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stations>['observations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stations>['observations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stations>['observations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stations>['observations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStationsStationIdObservationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stations>['observations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStationsStationIdObservationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .stations(toValue(params))
          .observations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStationsStationIdObservationsLatestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stations>[0]>,
  options?: Parameters<ReturnType<typeof client.stations>['observations']['latest']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'stations',
    '/stations/{stationId}/observations/latest',
    toValue(params),
    keyArgs,
  ] as const
}

export function getStationsStationIdObservationsLatestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stations>[0]>,
  options?: Parameters<ReturnType<typeof client.stations>['observations']['latest']['get']>[0],
) {
  return {
    queryKey: computed(() => getStationsStationIdObservationsLatestQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .stations(toValue(params))
        .observations.latest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStationsStationIdObservationsLatest<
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
  params: MaybeRefOrGetter<Parameters<typeof client.stations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.stations>['observations']['latest']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.stations>['observations']['latest']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStationsStationIdObservationsLatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stations>['observations']['latest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getStationsStationIdObservationsLatestQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .stations(toValue(params))
          .observations.latest.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStationsStationIdObservationsTimeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stations>['observations']>[0]>,
) {
  return [
    'stations',
    '/stations/{stationId}/observations/{time}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getStationsStationIdObservationsTimeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stations>['observations']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.stations>['observations']>['get']>[0],
) {
  return {
    queryKey: computed(() => getStationsStationIdObservationsTimeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .stations(toValue(params))
        .observations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStationsStationIdObservationsTime<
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
  params: MaybeRefOrGetter<Parameters<typeof client.stations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stations>['observations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.stations>['observations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.stations>['observations']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStationsStationIdObservationsTimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.stations>['observations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStationsStationIdObservationsTimeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .stations(toValue(params))
          .observations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStationsStationIdTafsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stations>[0]>,
) {
  return ['stations', '/stations/{stationId}/tafs', toValue(params)] as const
}

export function getStationsStationIdTafsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stations>[0]>,
  options?: Parameters<ReturnType<typeof client.stations>['tafs']['get']>[0],
) {
  return {
    queryKey: computed(() => getStationsStationIdTafsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .stations(toValue(params))
        .tafs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStationsStationIdTafs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stations>['tafs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stations>['tafs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stations>['tafs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stations>['tafs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStationsStationIdTafsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stations>['tafs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStationsStationIdTafsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .stations(toValue(params))
          .tafs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStationsStationIdTafsDateTimeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stations>['tafs']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.stations>['tafs']>>[0]>,
) {
  return [
    'stations',
    '/stations/{stationId}/tafs/{date}/{time}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getStationsStationIdTafsDateTimeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stations>['tafs']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.stations>['tafs']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.stations>['tafs']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getStationsStationIdTafsDateTimeQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .stations(toValue(params))
        .tafs(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStationsStationIdTafsDateTime<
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
  params: MaybeRefOrGetter<Parameters<typeof client.stations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stations>['tafs']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.stations>['tafs']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stations>['tafs']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.stations>['tafs']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStationsStationIdTafsDateTimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.stations>['tafs']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStationsStationIdTafsDateTimeQueryKey(params, params2, params3)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .stations(toValue(params))
          .tafs(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStationsQueryKey(options?: Parameters<typeof client.stations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stations', '/stations', keyArgs] as const
}

export function getStationsQueryOptions(options?: Parameters<typeof client.stations.get>[0]) {
  return {
    queryKey: getStationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStations<
  TData = Extract<Awaited<ReturnType<typeof client.stations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stations.get>>, { error: null }>['data'],
          ReturnType<typeof getStationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stations.get({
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

export function getStationsStationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stations>[0]>,
) {
  return ['stations', '/stations/{stationId}', toValue(params)] as const
}

export function getStationsStationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stations>[0]>,
  options?: Parameters<ReturnType<typeof client.stations>['get']>[0],
) {
  return {
    queryKey: computed(() => getStationsStationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .stations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStationsStationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stations>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStationsStationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStationsStationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .stations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOfficesOfficeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offices>[0]>,
) {
  return ['offices', '/offices/{officeId}', toValue(params)] as const
}

export function getOfficesOfficeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offices>[0]>,
  options?: Parameters<ReturnType<typeof client.offices>['get']>[0],
) {
  return {
    queryKey: computed(() => getOfficesOfficeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOfficesOfficeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.offices>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.offices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOfficesOfficeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOfficesOfficeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOfficesOfficeIdBriefingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offices>[0]>,
) {
  return ['offices', '/offices/{officeId}/briefing', toValue(params)] as const
}

export function getOfficesOfficeIdBriefingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offices>[0]>,
  options?: Parameters<ReturnType<typeof client.offices>['briefing']['get']>[0],
) {
  return {
    queryKey: computed(() => getOfficesOfficeIdBriefingQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offices(toValue(params))
        .briefing.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOfficesOfficeIdBriefing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offices>['briefing']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offices>['briefing']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.offices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offices>['briefing']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offices>['briefing']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOfficesOfficeIdBriefingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offices>['briefing']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOfficesOfficeIdBriefingQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offices(toValue(params))
          .briefing.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOfficesOfficeIdBriefingDownloadLatestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offices>[0]>,
) {
  return ['offices', '/offices/{officeId}/briefing/download/latest', toValue(params)] as const
}

export function getOfficesOfficeIdBriefingDownloadLatestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offices>[0]>,
  options?: Parameters<
    ReturnType<typeof client.offices>['briefing']['download']['latest']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOfficesOfficeIdBriefingDownloadLatestQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offices(toValue(params))
        .briefing.download.latest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOfficesOfficeIdBriefingDownloadLatest<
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
  params: MaybeRefOrGetter<Parameters<typeof client.offices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.offices>['briefing']['download']['latest']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.offices>['briefing']['download']['latest']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOfficesOfficeIdBriefingDownloadLatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.offices>['briefing']['download']['latest']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOfficesOfficeIdBriefingDownloadLatestQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offices(toValue(params))
          .briefing.download.latest.get({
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

export function getOfficesOfficeIdBriefingDownloadBriefingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.offices>['briefing']['download']>[0]
  >,
) {
  return [
    'offices',
    '/offices/{officeId}/briefing/download/{briefingId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOfficesOfficeIdBriefingDownloadBriefingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.offices>['briefing']['download']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.offices>['briefing']['download']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOfficesOfficeIdBriefingDownloadBriefingIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offices(toValue(params))
        .briefing.download(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOfficesOfficeIdBriefingDownloadBriefingId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.offices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.offices>['briefing']['download']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.offices>['briefing']['download']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOfficesOfficeIdBriefingDownloadBriefingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offices>['briefing']['download']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOfficesOfficeIdBriefingDownloadBriefingIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offices(toValue(params))
          .briefing.download(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOfficesOfficeIdHeadlinesHeadlineIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offices>['headlines']>[0]>,
) {
  return [
    'offices',
    '/offices/{officeId}/headlines/{headlineId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOfficesOfficeIdHeadlinesHeadlineIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offices>['headlines']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.offices>['headlines']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOfficesOfficeIdHeadlinesHeadlineIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offices(toValue(params))
        .headlines(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOfficesOfficeIdHeadlinesHeadlineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.offices>['headlines']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.offices>['headlines']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.offices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offices>['headlines']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.offices>['headlines']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.offices>['headlines']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOfficesOfficeIdHeadlinesHeadlineIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.offices>['headlines']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOfficesOfficeIdHeadlinesHeadlineIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offices(toValue(params))
          .headlines(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOfficesOfficeIdHeadlinesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offices>[0]>,
) {
  return ['offices', '/offices/{officeId}/headlines', toValue(params)] as const
}

export function getOfficesOfficeIdHeadlinesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offices>[0]>,
  options?: Parameters<ReturnType<typeof client.offices>['headlines']['get']>[0],
) {
  return {
    queryKey: computed(() => getOfficesOfficeIdHeadlinesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offices(toValue(params))
        .headlines.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOfficesOfficeIdHeadlines<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offices>['headlines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offices>['headlines']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.offices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offices>['headlines']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offices>['headlines']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOfficesOfficeIdHeadlinesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offices>['headlines']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOfficesOfficeIdHeadlinesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offices(toValue(params))
          .headlines.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOfficesOfficeIdWeatherstoriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offices>[0]>,
) {
  return ['offices', '/offices/{officeId}/weatherstories', toValue(params)] as const
}

export function getOfficesOfficeIdWeatherstoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offices>[0]>,
  options?: Parameters<ReturnType<typeof client.offices>['weatherstories']['get']>[0],
) {
  return {
    queryKey: computed(() => getOfficesOfficeIdWeatherstoriesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offices(toValue(params))
        .weatherstories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOfficesOfficeIdWeatherstories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offices>['weatherstories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offices>['weatherstories']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.offices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offices>['weatherstories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offices>['weatherstories']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOfficesOfficeIdWeatherstoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offices>['weatherstories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOfficesOfficeIdWeatherstoriesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offices(toValue(params))
          .weatherstories.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOfficesOfficeIdWeatherstoriesDownloadImageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.offices>['weatherstories']['download']>[0]
  >,
) {
  return [
    'offices',
    '/offices/{officeId}/weatherstories/download/{imageId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOfficesOfficeIdWeatherstoriesDownloadImageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.offices>['weatherstories']['download']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.offices>['weatherstories']['download']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOfficesOfficeIdWeatherstoriesDownloadImageIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offices(toValue(params))
        .weatherstories.download(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOfficesOfficeIdWeatherstoriesDownloadImageId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.offices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.offices>['weatherstories']['download']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.offices>['weatherstories']['download']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOfficesOfficeIdWeatherstoriesDownloadImageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offices>['weatherstories']['download']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOfficesOfficeIdWeatherstoriesDownloadImageIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offices(toValue(params))
          .weatherstories.download(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRadarServersQueryKey(options?: Parameters<typeof client.radar.servers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['radar', '/radar/servers', keyArgs] as const
}

export function getRadarServersQueryOptions(
  options?: Parameters<typeof client.radar.servers.get>[0],
) {
  return {
    queryKey: getRadarServersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.radar.servers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRadarServers<
  TData = Extract<Awaited<ReturnType<typeof client.radar.servers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.radar.servers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.radar.servers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.radar.servers.get>>, { error: null }>['data'],
          ReturnType<typeof getRadarServersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.radar.servers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRadarServersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.radar.servers.get({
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

export function getRadarServersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.radar.servers>[0]>,
  options?: Parameters<ReturnType<typeof client.radar.servers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['radar', '/radar/servers/{id}', toValue(params), keyArgs] as const
}

export function getRadarServersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.radar.servers>[0]>,
  options?: Parameters<ReturnType<typeof client.radar.servers>['get']>[0],
) {
  return {
    queryKey: computed(() => getRadarServersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.radar
        .servers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRadarServersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.radar.servers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.radar.servers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.radar.servers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.radar.servers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.radar.servers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRadarServersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.radar.servers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRadarServersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.radar
          .servers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRadarSpgdsQueryKey(options?: Parameters<typeof client.radar.spgds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['radar', '/radar/spgds', keyArgs] as const
}

export function getRadarSpgdsQueryOptions(options?: Parameters<typeof client.radar.spgds.get>[0]) {
  return {
    queryKey: getRadarSpgdsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.radar.spgds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRadarSpgds<
  TData = Extract<Awaited<ReturnType<typeof client.radar.spgds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.radar.spgds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.radar.spgds.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.radar.spgds.get>>, { error: null }>['data'],
          ReturnType<typeof getRadarSpgdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.radar.spgds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRadarSpgdsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.radar.spgds.get({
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

export function getRadarStationsQueryKey(
  options?: Parameters<typeof client.radar.stations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['radar', '/radar/stations', keyArgs] as const
}

export function getRadarStationsQueryOptions(
  options?: Parameters<typeof client.radar.stations.get>[0],
) {
  return {
    queryKey: getRadarStationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.radar.stations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRadarStations<
  TData = Extract<Awaited<ReturnType<typeof client.radar.stations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.radar.stations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.radar.stations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.radar.stations.get>>, { error: null }>['data'],
          ReturnType<typeof getRadarStationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.radar.stations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRadarStationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.radar.stations.get({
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

export function getRadarStationsStationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.radar.stations>[0]>,
  options?: Parameters<ReturnType<typeof client.radar.stations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['radar', '/radar/stations/{stationId}', toValue(params), keyArgs] as const
}

export function getRadarStationsStationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.radar.stations>[0]>,
  options?: Parameters<ReturnType<typeof client.radar.stations>['get']>[0],
) {
  return {
    queryKey: computed(() => getRadarStationsStationIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.radar
        .stations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRadarStationsStationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.radar.stations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.radar.stations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.radar.stations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.radar.stations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.radar.stations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRadarStationsStationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.radar.stations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRadarStationsStationIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.radar
          .stations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRadarStationsStationIdAlarmsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.radar.stations>[0]>,
) {
  return ['radar', '/radar/stations/{stationId}/alarms', toValue(params)] as const
}

export function getRadarStationsStationIdAlarmsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.radar.stations>[0]>,
  options?: Parameters<ReturnType<typeof client.radar.stations>['alarms']['get']>[0],
) {
  return {
    queryKey: computed(() => getRadarStationsStationIdAlarmsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.radar
        .stations(toValue(params))
        .alarms.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRadarStationsStationIdAlarms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.radar.stations>['alarms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.radar.stations>['alarms']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.radar.stations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.radar.stations>['alarms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.radar.stations>['alarms']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRadarStationsStationIdAlarmsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.radar.stations>['alarms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRadarStationsStationIdAlarmsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.radar
          .stations(toValue(params))
          .alarms.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRadarQueuesHostQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.radar.queues>[0]>,
  options?: Parameters<ReturnType<typeof client.radar.queues>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['radar', '/radar/queues/{host}', toValue(params), keyArgs] as const
}

export function getRadarQueuesHostQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.radar.queues>[0]>,
  options?: Parameters<ReturnType<typeof client.radar.queues>['get']>[0],
) {
  return {
    queryKey: computed(() => getRadarQueuesHostQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.radar
        .queues(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRadarQueuesHost<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.radar.queues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.radar.queues>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.radar.queues>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.radar.queues>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.radar.queues>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRadarQueuesHostQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.radar.queues>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRadarQueuesHostQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.radar
          .queues(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRadarProfilersStationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.radar.profilers>[0]>,
  options?: Parameters<ReturnType<typeof client.radar.profilers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['radar', '/radar/profilers/{stationId}', toValue(params), keyArgs] as const
}

export function getRadarProfilersStationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.radar.profilers>[0]>,
  options?: Parameters<ReturnType<typeof client.radar.profilers>['get']>[0],
) {
  return {
    queryKey: computed(() => getRadarProfilersStationIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.radar
        .profilers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRadarProfilersStationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.radar.profilers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.radar.profilers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.radar.profilers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.radar.profilers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.radar.profilers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRadarProfilersStationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.radar.profilers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRadarProfilersStationIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.radar
          .profilers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRadioQueryKey() {
  return ['radio', '/radio'] as const
}

export function getRadioQueryOptions(options?: Parameters<typeof client.radio.get>[0]) {
  return {
    queryKey: getRadioQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.radio.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRadio<
  TData = Extract<Awaited<ReturnType<typeof client.radio.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.radio.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.radio.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.radio.get>>, { error: null }>['data'],
          ReturnType<typeof getRadioQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.radio.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRadioQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.radio.get({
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

export function getRadioCallSignQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.radio>[0]>,
) {
  return ['radio', '/radio/{callSign}', toValue(params)] as const
}

export function getRadioCallSignQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.radio>[0]>,
  options?: Parameters<ReturnType<typeof client.radio>['get']>[0],
) {
  return {
    queryKey: computed(() => getRadioCallSignQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .radio(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRadioCallSign<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.radio>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.radio>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.radio>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.radio>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.radio>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRadioCallSignQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.radio>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRadioCallSignQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .radio(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRadioCallSignBroadcastQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.radio>[0]>,
) {
  return ['radio', '/radio/{callSign}/broadcast', toValue(params)] as const
}

export function getRadioCallSignBroadcastQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.radio>[0]>,
  options?: Parameters<ReturnType<typeof client.radio>['broadcast']['get']>[0],
) {
  return {
    queryKey: computed(() => getRadioCallSignBroadcastQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .radio(toValue(params))
        .broadcast.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRadioCallSignBroadcast<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.radio>['broadcast']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.radio>['broadcast']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.radio>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.radio>['broadcast']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.radio>['broadcast']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRadioCallSignBroadcastQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.radio>['broadcast']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRadioCallSignBroadcastQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .radio(toValue(params))
          .broadcast.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProductsQueryKey(options?: Parameters<typeof client.products.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['products', '/products', keyArgs] as const
}

export function getProductsQueryOptions(options?: Parameters<typeof client.products.get>[0]) {
  return {
    queryKey: getProductsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProducts<
  TData = Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
          ReturnType<typeof getProductsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProductsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products.get({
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

export function getProductsLocationsQueryKey() {
  return ['products', '/products/locations'] as const
}

export function getProductsLocationsQueryOptions(
  options?: Parameters<typeof client.products.locations.get>[0],
) {
  return {
    queryKey: getProductsLocationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products.locations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProductsLocations<
  TData = Extract<
    Awaited<ReturnType<typeof client.products.locations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.locations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.products.locations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.products.locations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProductsLocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProductsLocationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products.locations.get({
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

export function getProductsTypesQueryKey() {
  return ['products', '/products/types'] as const
}

export function getProductsTypesQueryOptions(
  options?: Parameters<typeof client.products.types.get>[0],
) {
  return {
    queryKey: getProductsTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProductsTypes<
  TData = Extract<Awaited<ReturnType<typeof client.products.types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.products.types.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.products.types.get>>, { error: null }>['data'],
          ReturnType<typeof getProductsTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProductsTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products.types.get({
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

export function getProductsProductIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
) {
  return ['products', '/products/{productId}', toValue(params)] as const
}

export function getProductsProductIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
  options?: Parameters<ReturnType<typeof client.products>['get']>[0],
) {
  return {
    queryKey: computed(() => getProductsProductIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .products(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProductsProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProductsProductIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProductsProductIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .products(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProductsTypesTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.products.types>[0]>,
) {
  return ['products', '/products/types/{typeId}', toValue(params)] as const
}

export function getProductsTypesTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.products.types>[0]>,
  options?: Parameters<ReturnType<typeof client.products.types>['get']>[0],
) {
  return {
    queryKey: computed(() => getProductsTypesTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products
        .types(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProductsTypesTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products.types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products.types>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.products.types>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products.types>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products.types>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProductsTypesTypeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products.types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProductsTypesTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products
          .types(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProductsTypesTypeIdLocationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.products.types>[0]>,
) {
  return ['products', '/products/types/{typeId}/locations', toValue(params)] as const
}

export function getProductsTypesTypeIdLocationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.products.types>[0]>,
  options?: Parameters<ReturnType<typeof client.products.types>['locations']['get']>[0],
) {
  return {
    queryKey: computed(() => getProductsTypesTypeIdLocationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products
        .types(toValue(params))
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProductsTypesTypeIdLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products.types>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products.types>['locations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.products.types>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products.types>['locations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products.types>['locations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProductsTypesTypeIdLocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products.types>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProductsTypesTypeIdLocationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products
          .types(toValue(params))
          .locations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProductsLocationsLocationIdTypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.products.locations>[0]>,
) {
  return ['products', '/products/locations/{locationId}/types', toValue(params)] as const
}

export function getProductsLocationsLocationIdTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.products.locations>[0]>,
  options?: Parameters<ReturnType<typeof client.products.locations>['types']['get']>[0],
) {
  return {
    queryKey: computed(() => getProductsLocationsLocationIdTypesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products
        .locations(toValue(params))
        .types.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProductsLocationsLocationIdTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products.locations>['types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.products.locations>['types']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.products.locations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products.locations>['types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products.locations>['types']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProductsLocationsLocationIdTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products.locations>['types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProductsLocationsLocationIdTypesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products
          .locations(toValue(params))
          .types.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProductsTypesTypeIdLocationsLocationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.products.types>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.products.types>['locations']>[0]>,
) {
  return [
    'products',
    '/products/types/{typeId}/locations/{locationId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProductsTypesTypeIdLocationsLocationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.products.types>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.products.types>['locations']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.products.types>['locations']>['get']>[0],
) {
  return {
    queryKey: computed(() => getProductsTypesTypeIdLocationsLocationIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products
        .types(toValue(params))
        .locations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProductsTypesTypeIdLocationsLocationId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.products.types>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.products.types>['locations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.products.types>['locations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.products.types>['locations']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProductsTypesTypeIdLocationsLocationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.products.types>['locations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProductsTypesTypeIdLocationsLocationIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products
          .types(toValue(params))
          .locations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProductsTypesTypeIdLocationsLocationIdLatestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.products.types>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.products.types>['locations']>[0]>,
) {
  return [
    'products',
    '/products/types/{typeId}/locations/{locationId}/latest',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProductsTypesTypeIdLocationsLocationIdLatestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.products.types>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.products.types>['locations']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.products.types>['locations']>['latest']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProductsTypesTypeIdLocationsLocationIdLatestQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products
        .types(toValue(params))
        .locations(toValue(params2))
        .latest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProductsTypesTypeIdLocationsLocationIdLatest<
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
  params: MaybeRefOrGetter<Parameters<typeof client.products.types>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.products.types>['locations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.products.types>['locations']>['latest']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProductsTypesTypeIdLocationsLocationIdLatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.products.types>['locations']>['latest']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProductsTypesTypeIdLocationsLocationIdLatestQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products
          .types(toValue(params))
          .locations(toValue(params2))
          .latest.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getZonesQueryKey(options?: Parameters<typeof client.zones.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['zones', '/zones', keyArgs] as const
}

export function getZonesQueryOptions(options?: Parameters<typeof client.zones.get>[0]) {
  return {
    queryKey: getZonesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.zones.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useZones<
  TData = Extract<Awaited<ReturnType<typeof client.zones.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.zones.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.zones.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.zones.get>>, { error: null }>['data'],
          ReturnType<typeof getZonesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.zones.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getZonesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.zones.get({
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

export function getZonesTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.zones>[0]>,
  options?: Parameters<ReturnType<typeof client.zones>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['zones', '/zones/{type}', toValue(params), keyArgs] as const
}

export function getZonesTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.zones>[0]>,
  options?: Parameters<ReturnType<typeof client.zones>['get']>[0],
) {
  return {
    queryKey: computed(() => getZonesTypeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .zones(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useZonesType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.zones>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.zones>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.zones>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.zones>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.zones>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getZonesTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.zones>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getZonesTypeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .zones(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getZonesTypeZoneIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.zones>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.zones>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.zones>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['zones', '/zones/{type}/{zoneId}', toValue(params), toValue(params2), keyArgs] as const
}

export function getZonesTypeZoneIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.zones>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.zones>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.zones>>['get']>[0],
) {
  return {
    queryKey: computed(() => getZonesTypeZoneIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .zones(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useZonesTypeZoneId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.zones>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.zones>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getZonesTypeZoneIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.zones>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getZonesTypeZoneIdQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .zones(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getZonesTypeZoneIdForecastQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.zones>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.zones>>[0]>,
) {
  return ['zones', '/zones/{type}/{zoneId}/forecast', toValue(params), toValue(params2)] as const
}

export function getZonesTypeZoneIdForecastQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.zones>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.zones>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.zones>>['forecast']['get']>[0],
) {
  return {
    queryKey: computed(() => getZonesTypeZoneIdForecastQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .zones(toValue(params))(toValue(params2))
        .forecast.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useZonesTypeZoneIdForecast<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['forecast']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['forecast']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.zones>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.zones>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['forecast']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['forecast']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getZonesTypeZoneIdForecastQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.zones>>['forecast']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getZonesTypeZoneIdForecastQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .zones(toValue(params))(toValue(params2))
          .forecast.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getZonesTypeZoneIdRadioQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.zones>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.zones>>[0]>,
) {
  return ['zones', '/zones/{type}/{zoneId}/radio', toValue(params), toValue(params2)] as const
}

export function getZonesTypeZoneIdRadioQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.zones>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.zones>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.zones>>['radio']['get']>[0],
) {
  return {
    queryKey: computed(() => getZonesTypeZoneIdRadioQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .zones(toValue(params))(toValue(params2))
        .radio.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useZonesTypeZoneIdRadio<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['radio']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['radio']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.zones>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.zones>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['radio']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.zones>>['radio']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getZonesTypeZoneIdRadioQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.zones>>['radio']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getZonesTypeZoneIdRadioQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .zones(toValue(params))(toValue(params2))
          .radio.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getZonesForecastZoneIdObservationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.zones.forecast>[0]>,
  options?: Parameters<ReturnType<typeof client.zones.forecast>['observations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['zones', '/zones/forecast/{zoneId}/observations', toValue(params), keyArgs] as const
}

export function getZonesForecastZoneIdObservationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.zones.forecast>[0]>,
  options?: Parameters<ReturnType<typeof client.zones.forecast>['observations']['get']>[0],
) {
  return {
    queryKey: computed(() => getZonesForecastZoneIdObservationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.zones
        .forecast(toValue(params))
        .observations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useZonesForecastZoneIdObservations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.zones.forecast>['observations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.zones.forecast>['observations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.zones.forecast>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.zones.forecast>['observations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.zones.forecast>['observations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getZonesForecastZoneIdObservationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.zones.forecast>['observations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getZonesForecastZoneIdObservationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.zones
          .forecast(toValue(params))
          .observations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getZonesForecastZoneIdStationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.zones.forecast>[0]>,
) {
  return ['zones', '/zones/forecast/{zoneId}/stations', toValue(params)] as const
}

export function getZonesForecastZoneIdStationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.zones.forecast>[0]>,
  options?: Parameters<ReturnType<typeof client.zones.forecast>['stations']['get']>[0],
) {
  return {
    queryKey: computed(() => getZonesForecastZoneIdStationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.zones
        .forecast(toValue(params))
        .stations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useZonesForecastZoneIdStations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.zones.forecast>['stations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.zones.forecast>['stations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.zones.forecast>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.zones.forecast>['stations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.zones.forecast>['stations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getZonesForecastZoneIdStationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.zones.forecast>['stations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getZonesForecastZoneIdStationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.zones
          .forecast(toValue(params))
          .stations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
