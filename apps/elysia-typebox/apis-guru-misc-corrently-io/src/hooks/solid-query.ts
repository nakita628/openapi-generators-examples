import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAlternativeKey() {
  return ['alternative'] as const
}

export function getGsiKey() {
  return ['gsi'] as const
}

export function getMeteringKey() {
  return ['metering'] as const
}

export function getQuittungKey() {
  return ['quittung'] as const
}

export function getStromkontoKey() {
  return ['stromkonto'] as const
}

export function getTariffKey() {
  return ['tariff'] as const
}

export function getWimKey() {
  return ['wim'] as const
}

export function getAlternativeEaseeLastSessionsQueryKey(
  options?: Parameters<typeof client.alternative.easee.lastSessions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['alternative', '/alternative/easee/lastSessions', keyArgs] as const
}

export function getAlternativeEaseeLastSessionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.alternative.easee.lastSessions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.alternative.easee.lastSessions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.alternative.easee.lastSessions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.alternative.easee.lastSessions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlternativeEaseeLastSessionsQueryKey>
  >({
    queryKey: getAlternativeEaseeLastSessionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.alternative.easee.lastSessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAlternativeEaseeLastSessions<
  TData = Extract<
    Awaited<ReturnType<typeof client.alternative.easee.lastSessions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.alternative.easee.lastSessions.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.alternative.easee.lastSessions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAlternativeEaseeLastSessionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alternative.easee.lastSessions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAlternativeEaseeLastSessionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAlternativeOcppLastSessionsQueryKey() {
  return ['alternative', '/alternative/ocpp/lastSessions'] as const
}

export function getAlternativeOcppLastSessionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.alternative.ocpp.lastSessions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.alternative.ocpp.lastSessions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.alternative.ocpp.lastSessions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.alternative.ocpp.lastSessions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlternativeOcppLastSessionsQueryKey>
  >({
    queryKey: getAlternativeOcppLastSessionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.alternative.ocpp.lastSessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAlternativeOcppLastSessions<
  TData = Extract<
    Awaited<ReturnType<typeof client.alternative.ocpp.lastSessions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.alternative.ocpp.lastSessions.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.alternative.ocpp.lastSessions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAlternativeOcppLastSessionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alternative.ocpp.lastSessions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAlternativeOcppLastSessionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAlternativeOpenmeterActivitiesQueryKey() {
  return ['alternative', '/alternative/openmeter/activities'] as const
}

export function getAlternativeOpenmeterActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.alternative.openmeter.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.alternative.openmeter.activities.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.alternative.openmeter.activities.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.alternative.openmeter.activities.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlternativeOpenmeterActivitiesQueryKey>
  >({
    queryKey: getAlternativeOpenmeterActivitiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.alternative.openmeter.activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAlternativeOpenmeterActivities<
  TData = Extract<
    Awaited<ReturnType<typeof client.alternative.openmeter.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.alternative.openmeter.activities.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.alternative.openmeter.activities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAlternativeOpenmeterActivitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alternative.openmeter.activities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAlternativeOpenmeterActivitiesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAlternativeOpenmeterMetersQueryKey() {
  return ['alternative', '/alternative/openmeter/meters'] as const
}

export function getAlternativeOpenmeterMetersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.alternative.openmeter.meters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.alternative.openmeter.meters.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.alternative.openmeter.meters.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.alternative.openmeter.meters.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlternativeOpenmeterMetersQueryKey>
  >({
    queryKey: getAlternativeOpenmeterMetersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.alternative.openmeter.meters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAlternativeOpenmeterMeters<
  TData = Extract<
    Awaited<ReturnType<typeof client.alternative.openmeter.meters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.alternative.openmeter.meters.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.alternative.openmeter.meters.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAlternativeOpenmeterMetersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alternative.openmeter.meters.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAlternativeOpenmeterMetersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAlternativeOpenmeterReadingsQueryKey() {
  return ['alternative', '/alternative/openmeter/readings'] as const
}

export function getAlternativeOpenmeterReadingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.alternative.openmeter.readings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.alternative.openmeter.readings.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.alternative.openmeter.readings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.alternative.openmeter.readings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlternativeOpenmeterReadingsQueryKey>
  >({
    queryKey: getAlternativeOpenmeterReadingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.alternative.openmeter.readings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAlternativeOpenmeterReadings<
  TData = Extract<
    Awaited<ReturnType<typeof client.alternative.openmeter.readings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.alternative.openmeter.readings.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.alternative.openmeter.readings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAlternativeOpenmeterReadingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alternative.openmeter.readings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAlternativeOpenmeterReadingsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGsiBestHourQueryKey(options?: Parameters<typeof client.gsi.bestHour.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gsi', '/gsi/bestHour', keyArgs] as const
}

export function getGsiBestHourQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gsi.bestHour.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gsi.bestHour.get>>['error'], null>,
>(options?: Parameters<typeof client.gsi.bestHour.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gsi.bestHour.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGsiBestHourQueryKey>
  >({
    queryKey: getGsiBestHourQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gsi.bestHour.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGsiBestHour<
  TData = Extract<Awaited<ReturnType<typeof client.gsi.bestHour.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gsi.bestHour.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.gsi.bestHour.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGsiBestHourQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gsi.bestHour.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGsiBestHourQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGsiDispatchQueryKey(options?: Parameters<typeof client.gsi.dispatch.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gsi', '/gsi/dispatch', keyArgs] as const
}

export function getGsiDispatchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gsi.dispatch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gsi.dispatch.get>>['error'], null>,
>(options?: Parameters<typeof client.gsi.dispatch.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gsi.dispatch.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGsiDispatchQueryKey>
  >({
    queryKey: getGsiDispatchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gsi.dispatch.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGsiDispatch<
  TData = Extract<Awaited<ReturnType<typeof client.gsi.dispatch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gsi.dispatch.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.gsi.dispatch.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGsiDispatchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gsi.dispatch.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGsiDispatchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGsiMarketdataQueryKey(
  options?: Parameters<typeof client.gsi.marketdata.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gsi', '/gsi/marketdata', keyArgs] as const
}

export function getGsiMarketdataQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gsi.marketdata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gsi.marketdata.get>>['error'], null>,
>(options?: Parameters<typeof client.gsi.marketdata.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gsi.marketdata.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGsiMarketdataQueryKey>
  >({
    queryKey: getGsiMarketdataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gsi.marketdata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGsiMarketdata<
  TData = Extract<Awaited<ReturnType<typeof client.gsi.marketdata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gsi.marketdata.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.gsi.marketdata.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGsiMarketdataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gsi.marketdata.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGsiMarketdataQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGsiPredictionQueryKey(
  options?: Parameters<typeof client.gsi.prediction.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gsi', '/gsi/prediction', keyArgs] as const
}

export function getGsiPredictionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gsi.prediction.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gsi.prediction.get>>['error'], null>,
>(options?: Parameters<typeof client.gsi.prediction.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gsi.prediction.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGsiPredictionQueryKey>
  >({
    queryKey: getGsiPredictionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gsi.prediction.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGsiPrediction<
  TData = Extract<Awaited<ReturnType<typeof client.gsi.prediction.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gsi.prediction.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.gsi.prediction.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGsiPredictionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gsi.prediction.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGsiPredictionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMeteringReadingQueryKey(
  options?: Parameters<typeof client.metering.reading.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metering', '/metering/reading', keyArgs] as const
}

export function getMeteringReadingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metering.reading.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metering.reading.get>>['error'], null>,
>(options?: Parameters<typeof client.metering.reading.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metering.reading.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeteringReadingQueryKey>
  >({
    queryKey: getMeteringReadingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metering.reading.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMeteringReading<
  TData = Extract<Awaited<ReturnType<typeof client.metering.reading.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metering.reading.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.metering.reading.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeteringReadingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metering.reading.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeteringReadingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostMeteringReadingMutationKey() {
  return ['metering', '/metering/reading', 'POST'] as const
}

export function getPostMeteringReadingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.metering.reading.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.metering.reading.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.metering.reading.post>[0]
      options?: Parameters<typeof client.metering.reading.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeteringReadingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metering.reading.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMeteringReading<
  TError = Exclude<Awaited<ReturnType<typeof client.metering.reading.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.metering.reading.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.metering.reading.post>[0]
            options?: Parameters<typeof client.metering.reading.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMeteringReadingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostQuittungCommitMutationKey() {
  return ['quittung', '/quittung/commit', 'POST'] as const
}

export function getPostQuittungCommitMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quittung.commit.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quittung.commit.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.quittung.commit.post>[0]
      options?: Parameters<typeof client.quittung.commit.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuittungCommitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quittung.commit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQuittungCommit<
  TError = Exclude<Awaited<ReturnType<typeof client.quittung.commit.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.quittung.commit.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.quittung.commit.post>[0]
            options?: Parameters<typeof client.quittung.commit.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuittungCommitMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostQuittungCreateMutationKey() {
  return ['quittung', '/quittung/create', 'POST'] as const
}

export function getPostQuittungCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quittung.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quittung.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.quittung.create.post>[0]
      options?: Parameters<typeof client.quittung.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuittungCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quittung.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQuittungCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.quittung.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.quittung.create.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.quittung.create.post>[0]
            options?: Parameters<typeof client.quittung.create.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuittungCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostQuittungPrepareMutationKey() {
  return ['quittung', '/quittung/prepare', 'POST'] as const
}

export function getPostQuittungPrepareMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quittung.prepare.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quittung.prepare.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.quittung.prepare.post>[0]
      options?: Parameters<typeof client.quittung.prepare.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuittungPrepareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quittung.prepare.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQuittungPrepare<
  TError = Exclude<Awaited<ReturnType<typeof client.quittung.prepare.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.quittung.prepare.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.quittung.prepare.post>[0]
            options?: Parameters<typeof client.quittung.prepare.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuittungPrepareMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostQuittungTseMutationKey() {
  return ['quittung', '/quittung/tse', 'POST'] as const
}

export function getPostQuittungTseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quittung.tse.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quittung.tse.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.quittung.tse.post>[0]
      options?: Parameters<typeof client.quittung.tse.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuittungTseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quittung.tse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQuittungTse<
  TError = Exclude<Awaited<ReturnType<typeof client.quittung.tse.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.quittung.tse.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.quittung.tse.post>[0]
            options?: Parameters<typeof client.quittung.tse.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuittungTseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostQuittungTsedataMutationKey() {
  return ['quittung', '/quittung/tsedata', 'POST'] as const
}

export function getPostQuittungTsedataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quittung.tsedata.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quittung.tsedata.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.quittung.tsedata.post>[0]
      options?: Parameters<typeof client.quittung.tsedata.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuittungTsedataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quittung.tsedata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQuittungTsedata<
  TError = Exclude<Awaited<ReturnType<typeof client.quittung.tsedata.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.quittung.tsedata.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.quittung.tsedata.post>[0]
            options?: Parameters<typeof client.quittung.tsedata.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuittungTsedataMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostQuittungTsesignatureMutationKey() {
  return ['quittung', '/quittung/tsesignature', 'POST'] as const
}

export function getPostQuittungTsesignatureMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quittung.tsesignature.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quittung.tsesignature.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.quittung.tsesignature.post>[0]
      options?: Parameters<typeof client.quittung.tsesignature.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuittungTsesignatureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quittung.tsesignature.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQuittungTsesignature<
  TError = Exclude<Awaited<ReturnType<typeof client.quittung.tsesignature.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.quittung.tsesignature.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.quittung.tsesignature.post>[0]
            options?: Parameters<typeof client.quittung.tsesignature.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQuittungTsesignatureMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getQuittungZugferdQueryKey(
  options?: Parameters<typeof client.quittung.zugferd.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quittung', '/quittung/zugferd', keyArgs] as const
}

export function getQuittungZugferdQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.quittung.zugferd.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quittung.zugferd.get>>['error'], null>,
>(options?: Parameters<typeof client.quittung.zugferd.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.quittung.zugferd.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuittungZugferdQueryKey>
  >({
    queryKey: getQuittungZugferdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.quittung.zugferd.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createQuittungZugferd<
  TData = Extract<Awaited<ReturnType<typeof client.quittung.zugferd.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quittung.zugferd.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.quittung.zugferd.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getQuittungZugferdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quittung.zugferd.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQuittungZugferdQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStromkontoBalancesQueryKey(
  options?: Parameters<typeof client.stromkonto.balances.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stromkonto', '/stromkonto/balances', keyArgs] as const
}

export function getStromkontoBalancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stromkonto.balances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stromkonto.balances.get>>['error'], null>,
>(options?: Parameters<typeof client.stromkonto.balances.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stromkonto.balances.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStromkontoBalancesQueryKey>
  >({
    queryKey: getStromkontoBalancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stromkonto.balances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStromkontoBalances<
  TData = Extract<
    Awaited<ReturnType<typeof client.stromkonto.balances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stromkonto.balances.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.stromkonto.balances.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStromkontoBalancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stromkonto.balances.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStromkontoBalancesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStromkontoChoicesQueryKey(
  options?: Parameters<typeof client.stromkonto.choices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stromkonto', '/stromkonto/choices', keyArgs] as const
}

export function getStromkontoChoicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stromkonto.choices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stromkonto.choices.get>>['error'], null>,
>(options?: Parameters<typeof client.stromkonto.choices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stromkonto.choices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStromkontoChoicesQueryKey>
  >({
    queryKey: getStromkontoChoicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stromkonto.choices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStromkontoChoices<
  TData = Extract<
    Awaited<ReturnType<typeof client.stromkonto.choices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stromkonto.choices.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.stromkonto.choices.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStromkontoChoicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stromkonto.choices.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStromkontoChoicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostStromkontoLoginMutationKey() {
  return ['stromkonto', '/stromkonto/login', 'POST'] as const
}

export function getPostStromkontoLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.stromkonto.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.stromkonto.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.stromkonto.login.post>[0]
      options?: Parameters<typeof client.stromkonto.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStromkontoLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stromkonto.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStromkontoLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.stromkonto.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.stromkonto.login.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.stromkonto.login.post>[0]
            options?: Parameters<typeof client.stromkonto.login.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStromkontoLoginMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStromkontoPrepareTransactionMutationKey() {
  return ['stromkonto', '/stromkonto/prepareTransaction', 'POST'] as const
}

export function getPostStromkontoPrepareTransactionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stromkonto.prepareTransaction.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.stromkonto.prepareTransaction.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.stromkonto.prepareTransaction.post>[0]
      options?: Parameters<typeof client.stromkonto.prepareTransaction.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStromkontoPrepareTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stromkonto.prepareTransaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStromkontoPrepareTransaction<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stromkonto.prepareTransaction.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.stromkonto.prepareTransaction.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.stromkonto.prepareTransaction.post>[0]
            options?: Parameters<typeof client.stromkonto.prepareTransaction.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStromkontoPrepareTransactionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStromkontoRegisterMutationKey() {
  return ['stromkonto', '/stromkonto/register', 'POST'] as const
}

export function getPostStromkontoRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.stromkonto.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.stromkonto.register.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.stromkonto.register.post>[0]
      options?: Parameters<typeof client.stromkonto.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStromkontoRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stromkonto.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStromkontoRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.stromkonto.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.stromkonto.register.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.stromkonto.register.post>[0]
            options?: Parameters<typeof client.stromkonto.register.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStromkontoRegisterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTariffComponentsQueryKey(
  options?: Parameters<typeof client.tariff.components.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tariff', '/tariff/components', keyArgs] as const
}

export function getTariffComponentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.tariff.components.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tariff.components.get>>['error'], null>,
>(options?: Parameters<typeof client.tariff.components.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tariff.components.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTariffComponentsQueryKey>
  >({
    queryKey: getTariffComponentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tariff.components.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTariffComponents<
  TData = Extract<
    Awaited<ReturnType<typeof client.tariff.components.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tariff.components.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.tariff.components.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTariffComponentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tariff.components.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTariffComponentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTariffSlph0QueryKey(options?: Parameters<typeof client.tariff.slph0.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tariff', '/tariff/slph0', keyArgs] as const
}

export function getTariffSlph0QueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tariff.slph0.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tariff.slph0.get>>['error'], null>,
>(options?: Parameters<typeof client.tariff.slph0.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tariff.slph0.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTariffSlph0QueryKey>
  >({
    queryKey: getTariffSlph0QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tariff.slph0.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTariffSlph0<
  TData = Extract<Awaited<ReturnType<typeof client.tariff.slph0.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tariff.slph0.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tariff.slph0.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTariffSlph0QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tariff.slph0.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTariffSlph0QueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWimStatusQueryKey(options?: Parameters<typeof client.wim.status.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wim', '/wim/status', keyArgs] as const
}

export function getWimStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.wim.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wim.status.get>>['error'], null>,
>(options?: Parameters<typeof client.wim.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.wim.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWimStatusQueryKey>
  >({
    queryKey: getWimStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wim.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWimStatus<
  TData = Extract<Awaited<ReturnType<typeof client.wim.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wim.status.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.wim.status.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWimStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wim.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWimStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
