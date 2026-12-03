import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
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

export function getAlternativeEaseeLastSessionsQueryOptions(
  options?: Parameters<typeof client.alternative.easee.lastSessions.get>[0],
) {
  return {
    queryKey: getAlternativeEaseeLastSessionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.alternative.easee.lastSessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAlternativeEaseeLastSessions<
  TData = Extract<
    Awaited<ReturnType<typeof client.alternative.easee.lastSessions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.alternative.easee.lastSessions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.alternative.easee.lastSessions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.alternative.easee.lastSessions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAlternativeEaseeLastSessionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alternative.easee.lastSessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAlternativeEaseeLastSessionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.alternative.easee.lastSessions.get({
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

export function getAlternativeOcppLastSessionsQueryKey() {
  return ['alternative', '/alternative/ocpp/lastSessions'] as const
}

export function getAlternativeOcppLastSessionsQueryOptions(
  options?: Parameters<typeof client.alternative.ocpp.lastSessions.get>[0],
) {
  return {
    queryKey: getAlternativeOcppLastSessionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.alternative.ocpp.lastSessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAlternativeOcppLastSessions<
  TData = Extract<
    Awaited<ReturnType<typeof client.alternative.ocpp.lastSessions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.alternative.ocpp.lastSessions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.alternative.ocpp.lastSessions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.alternative.ocpp.lastSessions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAlternativeOcppLastSessionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alternative.ocpp.lastSessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAlternativeOcppLastSessionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.alternative.ocpp.lastSessions.get({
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

export function getAlternativeOpenmeterActivitiesQueryKey() {
  return ['alternative', '/alternative/openmeter/activities'] as const
}

export function getAlternativeOpenmeterActivitiesQueryOptions(
  options?: Parameters<typeof client.alternative.openmeter.activities.get>[0],
) {
  return {
    queryKey: getAlternativeOpenmeterActivitiesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.alternative.openmeter.activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAlternativeOpenmeterActivities<
  TData = Extract<
    Awaited<ReturnType<typeof client.alternative.openmeter.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.alternative.openmeter.activities.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.alternative.openmeter.activities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.alternative.openmeter.activities.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAlternativeOpenmeterActivitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alternative.openmeter.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAlternativeOpenmeterActivitiesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.alternative.openmeter.activities.get({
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

export function getAlternativeOpenmeterMetersQueryKey() {
  return ['alternative', '/alternative/openmeter/meters'] as const
}

export function getAlternativeOpenmeterMetersQueryOptions(
  options?: Parameters<typeof client.alternative.openmeter.meters.get>[0],
) {
  return {
    queryKey: getAlternativeOpenmeterMetersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.alternative.openmeter.meters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAlternativeOpenmeterMeters<
  TData = Extract<
    Awaited<ReturnType<typeof client.alternative.openmeter.meters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.alternative.openmeter.meters.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.alternative.openmeter.meters.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.alternative.openmeter.meters.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAlternativeOpenmeterMetersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alternative.openmeter.meters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAlternativeOpenmeterMetersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.alternative.openmeter.meters.get({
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

export function getAlternativeOpenmeterReadingsQueryKey() {
  return ['alternative', '/alternative/openmeter/readings'] as const
}

export function getAlternativeOpenmeterReadingsQueryOptions(
  options?: Parameters<typeof client.alternative.openmeter.readings.get>[0],
) {
  return {
    queryKey: getAlternativeOpenmeterReadingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.alternative.openmeter.readings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAlternativeOpenmeterReadings<
  TData = Extract<
    Awaited<ReturnType<typeof client.alternative.openmeter.readings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.alternative.openmeter.readings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.alternative.openmeter.readings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.alternative.openmeter.readings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAlternativeOpenmeterReadingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.alternative.openmeter.readings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAlternativeOpenmeterReadingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.alternative.openmeter.readings.get({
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

export function getGsiBestHourQueryKey(options?: Parameters<typeof client.gsi.bestHour.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gsi', '/gsi/bestHour', keyArgs] as const
}

export function getGsiBestHourQueryOptions(
  options?: Parameters<typeof client.gsi.bestHour.get>[0],
) {
  return {
    queryKey: getGsiBestHourQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gsi.bestHour.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGsiBestHour<
  TData = Extract<Awaited<ReturnType<typeof client.gsi.bestHour.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gsi.bestHour.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.gsi.bestHour.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.gsi.bestHour.get>>, { error: null }>['data'],
          ReturnType<typeof getGsiBestHourQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gsi.bestHour.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGsiBestHourQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gsi.bestHour.get({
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

export function getGsiDispatchQueryKey(options?: Parameters<typeof client.gsi.dispatch.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gsi', '/gsi/dispatch', keyArgs] as const
}

export function getGsiDispatchQueryOptions(
  options?: Parameters<typeof client.gsi.dispatch.get>[0],
) {
  return {
    queryKey: getGsiDispatchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gsi.dispatch.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGsiDispatch<
  TData = Extract<Awaited<ReturnType<typeof client.gsi.dispatch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gsi.dispatch.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.gsi.dispatch.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.gsi.dispatch.get>>, { error: null }>['data'],
          ReturnType<typeof getGsiDispatchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gsi.dispatch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGsiDispatchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gsi.dispatch.get({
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

export function getGsiMarketdataQueryKey(
  options?: Parameters<typeof client.gsi.marketdata.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gsi', '/gsi/marketdata', keyArgs] as const
}

export function getGsiMarketdataQueryOptions(
  options?: Parameters<typeof client.gsi.marketdata.get>[0],
) {
  return {
    queryKey: getGsiMarketdataQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gsi.marketdata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGsiMarketdata<
  TData = Extract<Awaited<ReturnType<typeof client.gsi.marketdata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gsi.marketdata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.gsi.marketdata.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.gsi.marketdata.get>>, { error: null }>['data'],
          ReturnType<typeof getGsiMarketdataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gsi.marketdata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGsiMarketdataQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gsi.marketdata.get({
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

export function getGsiPredictionQueryKey(
  options?: Parameters<typeof client.gsi.prediction.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gsi', '/gsi/prediction', keyArgs] as const
}

export function getGsiPredictionQueryOptions(
  options?: Parameters<typeof client.gsi.prediction.get>[0],
) {
  return {
    queryKey: getGsiPredictionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.gsi.prediction.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGsiPrediction<
  TData = Extract<Awaited<ReturnType<typeof client.gsi.prediction.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gsi.prediction.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.gsi.prediction.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.gsi.prediction.get>>, { error: null }>['data'],
          ReturnType<typeof getGsiPredictionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.gsi.prediction.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGsiPredictionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.gsi.prediction.get({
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

export function getMeteringReadingQueryKey(
  options?: Parameters<typeof client.metering.reading.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metering', '/metering/reading', keyArgs] as const
}

export function getMeteringReadingQueryOptions(
  options?: Parameters<typeof client.metering.reading.get>[0],
) {
  return {
    queryKey: getMeteringReadingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metering.reading.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMeteringReading<
  TData = Extract<Awaited<ReturnType<typeof client.metering.reading.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metering.reading.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.metering.reading.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.metering.reading.get>>, { error: null }>['data'],
          ReturnType<typeof getMeteringReadingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metering.reading.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeteringReadingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metering.reading.get({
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

export function usePostMeteringReading<
  TError = Exclude<Awaited<ReturnType<typeof client.metering.reading.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMeteringReadingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostQuittungCommit<
  TError = Exclude<Awaited<ReturnType<typeof client.quittung.commit.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.quittung.commit.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.quittung.commit.post>[0]
            options?: Parameters<typeof client.quittung.commit.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuittungCommitMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostQuittungCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.quittung.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.quittung.create.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.quittung.create.post>[0]
            options?: Parameters<typeof client.quittung.create.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuittungCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostQuittungPrepare<
  TError = Exclude<Awaited<ReturnType<typeof client.quittung.prepare.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuittungPrepareMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostQuittungTse<
  TError = Exclude<Awaited<ReturnType<typeof client.quittung.tse.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.quittung.tse.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.quittung.tse.post>[0]
            options?: Parameters<typeof client.quittung.tse.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuittungTseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostQuittungTsedata<
  TError = Exclude<Awaited<ReturnType<typeof client.quittung.tsedata.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuittungTsedataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostQuittungTsesignature<
  TError = Exclude<Awaited<ReturnType<typeof client.quittung.tsesignature.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuittungTsesignatureMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQuittungZugferdQueryKey(
  options?: Parameters<typeof client.quittung.zugferd.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quittung', '/quittung/zugferd', keyArgs] as const
}

export function getQuittungZugferdQueryOptions(
  options?: Parameters<typeof client.quittung.zugferd.get>[0],
) {
  return {
    queryKey: getQuittungZugferdQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.quittung.zugferd.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQuittungZugferd<
  TData = Extract<Awaited<ReturnType<typeof client.quittung.zugferd.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quittung.zugferd.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.quittung.zugferd.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.quittung.zugferd.get>>, { error: null }>['data'],
          ReturnType<typeof getQuittungZugferdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quittung.zugferd.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuittungZugferdQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.quittung.zugferd.get({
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

export function getStromkontoBalancesQueryKey(
  options?: Parameters<typeof client.stromkonto.balances.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stromkonto', '/stromkonto/balances', keyArgs] as const
}

export function getStromkontoBalancesQueryOptions(
  options?: Parameters<typeof client.stromkonto.balances.get>[0],
) {
  return {
    queryKey: getStromkontoBalancesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stromkonto.balances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStromkontoBalances<
  TData = Extract<
    Awaited<ReturnType<typeof client.stromkonto.balances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stromkonto.balances.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stromkonto.balances.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stromkonto.balances.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStromkontoBalancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stromkonto.balances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStromkontoBalancesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stromkonto.balances.get({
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

export function getStromkontoChoicesQueryKey(
  options?: Parameters<typeof client.stromkonto.choices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stromkonto', '/stromkonto/choices', keyArgs] as const
}

export function getStromkontoChoicesQueryOptions(
  options?: Parameters<typeof client.stromkonto.choices.get>[0],
) {
  return {
    queryKey: getStromkontoChoicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stromkonto.choices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStromkontoChoices<
  TData = Extract<
    Awaited<ReturnType<typeof client.stromkonto.choices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stromkonto.choices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stromkonto.choices.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stromkonto.choices.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStromkontoChoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stromkonto.choices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStromkontoChoicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stromkonto.choices.get({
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

export function usePostStromkontoLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.stromkonto.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStromkontoLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostStromkontoPrepareTransaction<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stromkonto.prepareTransaction.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStromkontoPrepareTransactionMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostStromkontoRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.stromkonto.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStromkontoRegisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTariffComponentsQueryKey(
  options?: Parameters<typeof client.tariff.components.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tariff', '/tariff/components', keyArgs] as const
}

export function getTariffComponentsQueryOptions(
  options?: Parameters<typeof client.tariff.components.get>[0],
) {
  return {
    queryKey: getTariffComponentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tariff.components.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTariffComponents<
  TData = Extract<
    Awaited<ReturnType<typeof client.tariff.components.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tariff.components.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.tariff.components.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.tariff.components.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTariffComponentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tariff.components.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTariffComponentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tariff.components.get({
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

export function getTariffSlph0QueryKey(options?: Parameters<typeof client.tariff.slph0.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tariff', '/tariff/slph0', keyArgs] as const
}

export function getTariffSlph0QueryOptions(
  options?: Parameters<typeof client.tariff.slph0.get>[0],
) {
  return {
    queryKey: getTariffSlph0QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tariff.slph0.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTariffSlph0<
  TData = Extract<Awaited<ReturnType<typeof client.tariff.slph0.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tariff.slph0.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tariff.slph0.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tariff.slph0.get>>, { error: null }>['data'],
          ReturnType<typeof getTariffSlph0QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tariff.slph0.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTariffSlph0QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tariff.slph0.get({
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

export function getWimStatusQueryKey(options?: Parameters<typeof client.wim.status.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wim', '/wim/status', keyArgs] as const
}

export function getWimStatusQueryOptions(options?: Parameters<typeof client.wim.status.get>[0]) {
  return {
    queryKey: getWimStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wim.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWimStatus<
  TData = Extract<Awaited<ReturnType<typeof client.wim.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.wim.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.wim.status.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.wim.status.get>>, { error: null }>['data'],
          ReturnType<typeof getWimStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wim.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWimStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wim.status.get({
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
