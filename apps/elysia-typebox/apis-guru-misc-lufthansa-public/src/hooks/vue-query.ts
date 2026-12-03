import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getOffersKey() {
  return ['offers'] as const
}

export function getOperationsKey() {
  return ['operations'] as const
}

export function getReferencesKey() {
  return ['references'] as const
}

export function getOffersLoungesLocationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offers.lounges>[0]>,
  options: Parameters<ReturnType<typeof client.offers.lounges>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offers', '/offers/lounges/{location}', toValue(params), keyArgs] as const
}

export function getOffersLoungesLocationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offers.lounges>[0]>,
  options: Parameters<ReturnType<typeof client.offers.lounges>['get']>[0],
) {
  return {
    queryKey: computed(() => getOffersLoungesLocationQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.offers
        .lounges(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOffersLoungesLocation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offers.lounges>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offers.lounges>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.offers.lounges>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offers.lounges>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offers.lounges>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOffersLoungesLocationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.offers.lounges>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOffersLoungesLocationQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.offers
          .lounges(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOffersSeatmapsFlightNumberOriginDestinationDateCabinClassQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offers.seatmaps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offers.seatmaps>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.offers.seatmaps>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.offers.seatmaps>>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.offers.seatmaps>>>>>[0]
  >,
) {
  return [
    'offers',
    '/offers/seatmaps/{flightNumber}/{origin}/{destination}/{date}/{cabinClass}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
  ] as const
}

export function getOffersSeatmapsFlightNumberOriginDestinationDateCabinClassQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offers.seatmaps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offers.seatmaps>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.offers.seatmaps>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.offers.seatmaps>>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.offers.seatmaps>>>>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.offers.seatmaps>>>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOffersSeatmapsFlightNumberOriginDestinationDateCabinClassQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.offers
        .seatmaps(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))(
          toValue(params5),
        )
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOffersSeatmapsFlightNumberOriginDestinationDateCabinClass<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.offers.seatmaps>>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.offers.seatmaps>>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.offers.seatmaps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offers.seatmaps>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.offers.seatmaps>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.offers.seatmaps>>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.offers.seatmaps>>>>>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<ReturnType<typeof client.offers.seatmaps>>>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<ReturnType<typeof client.offers.seatmaps>>>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOffersSeatmapsFlightNumberOriginDestinationDateCabinClassQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.offers.seatmaps>>>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOffersSeatmapsFlightNumberOriginDestinationDateCabinClassQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.offers
          .seatmaps(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))(
            toValue(params5),
          )
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOperationsFlightstatusArrivalsAirportCodeFromDateTimeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.operations.flightstatus.arrivals>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.operations.flightstatus.arrivals>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.operations.flightstatus.arrivals>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'operations',
    '/operations/flightstatus/arrivals/{airportCode}/{fromDateTime}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getOperationsFlightstatusArrivalsAirportCodeFromDateTimeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.operations.flightstatus.arrivals>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.operations.flightstatus.arrivals>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.operations.flightstatus.arrivals>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOperationsFlightstatusArrivalsAirportCodeFromDateTimeQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.operations.flightstatus
        .arrivals(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOperationsFlightstatusArrivalsAirportCodeFromDateTime<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.arrivals>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.arrivals>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.operations.flightstatus.arrivals>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.operations.flightstatus.arrivals>>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.operations.flightstatus.arrivals>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.operations.flightstatus.arrivals>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOperationsFlightstatusArrivalsAirportCodeFromDateTimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.operations.flightstatus.arrivals>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOperationsFlightstatusArrivalsAirportCodeFromDateTimeQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.operations.flightstatus
          .arrivals(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOperationsFlightstatusDeparturesAirportCodeFromDateTimeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.operations.flightstatus.departures>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.operations.flightstatus.departures>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.operations.flightstatus.departures>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'operations',
    '/operations/flightstatus/departures/{airportCode}/{fromDateTime}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getOperationsFlightstatusDeparturesAirportCodeFromDateTimeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.operations.flightstatus.departures>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.operations.flightstatus.departures>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.operations.flightstatus.departures>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOperationsFlightstatusDeparturesAirportCodeFromDateTimeQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.operations.flightstatus
        .departures(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOperationsFlightstatusDeparturesAirportCodeFromDateTime<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.departures>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.departures>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.operations.flightstatus.departures>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.operations.flightstatus.departures>>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.operations.flightstatus.departures>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.operations.flightstatus.departures>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOperationsFlightstatusDeparturesAirportCodeFromDateTimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.operations.flightstatus.departures>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOperationsFlightstatusDeparturesAirportCodeFromDateTimeQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.operations.flightstatus
          .departures(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOperationsFlightstatusRouteOriginDestinationDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.operations.flightstatus.route>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.operations.flightstatus.route>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.operations.flightstatus.route>>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.route>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'operations',
    '/operations/flightstatus/route/{origin}/{destination}/{date}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getOperationsFlightstatusRouteOriginDestinationDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.operations.flightstatus.route>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.operations.flightstatus.route>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.operations.flightstatus.route>>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.route>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOperationsFlightstatusRouteOriginDestinationDateQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.operations.flightstatus
        .route(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOperationsFlightstatusRouteOriginDestinationDate<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.route>>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.route>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.operations.flightstatus.route>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.operations.flightstatus.route>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.operations.flightstatus.route>>>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.operations.flightstatus.route>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.operations.flightstatus.route>>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOperationsFlightstatusRouteOriginDestinationDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.route>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOperationsFlightstatusRouteOriginDestinationDateQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.operations.flightstatus
          .route(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOperationsFlightstatusFlightNumberDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.operations.flightstatus>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.operations.flightstatus>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.operations.flightstatus>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'operations',
    '/operations/flightstatus/{flightNumber}/{date}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getOperationsFlightstatusFlightNumberDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.operations.flightstatus>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.operations.flightstatus>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.operations.flightstatus>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getOperationsFlightstatusFlightNumberDateQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.operations
        .flightstatus(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOperationsFlightstatusFlightNumberDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.operations.flightstatus>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.operations.flightstatus>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOperationsFlightstatusFlightNumberDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.operations.flightstatus>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOperationsFlightstatusFlightNumberDateQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.operations
          .flightstatus(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOperationsSchedulesOriginDestinationFromDateTimeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.operations.schedules>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.operations.schedules>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.operations.schedules>>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.operations.schedules>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'operations',
    '/operations/schedules/{origin}/{destination}/{fromDateTime}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getOperationsSchedulesOriginDestinationFromDateTimeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.operations.schedules>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.operations.schedules>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.operations.schedules>>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.operations.schedules>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOperationsSchedulesOriginDestinationFromDateTimeQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.operations
        .schedules(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOperationsSchedulesOriginDestinationFromDateTime<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.operations.schedules>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.operations.schedules>>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.operations.schedules>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.operations.schedules>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.operations.schedules>>>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.operations.schedules>>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.operations.schedules>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOperationsSchedulesOriginDestinationFromDateTimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.operations.schedules>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOperationsSchedulesOriginDestinationFromDateTimeQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.operations
          .schedules(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReferencesAircraftAircraftCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.references.aircraft>[0]>,
  options: Parameters<ReturnType<typeof client.references.aircraft>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['references', '/references/aircraft/{aircraftCode}', toValue(params), keyArgs] as const
}

export function getReferencesAircraftAircraftCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.references.aircraft>[0]>,
  options: Parameters<ReturnType<typeof client.references.aircraft>['get']>[0],
) {
  return {
    queryKey: computed(() => getReferencesAircraftAircraftCodeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.references
        .aircraft(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReferencesAircraftAircraftCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.references.aircraft>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.aircraft>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.references.aircraft>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.references.aircraft>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.references.aircraft>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReferencesAircraftAircraftCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.references.aircraft>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReferencesAircraftAircraftCodeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.references
          .aircraft(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReferencesAirlinesAirlineCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.references.airlines>[0]>,
  options: Parameters<ReturnType<typeof client.references.airlines>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['references', '/references/airlines/{airlineCode}', toValue(params), keyArgs] as const
}

export function getReferencesAirlinesAirlineCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.references.airlines>[0]>,
  options: Parameters<ReturnType<typeof client.references.airlines>['get']>[0],
) {
  return {
    queryKey: computed(() => getReferencesAirlinesAirlineCodeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.references
        .airlines(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReferencesAirlinesAirlineCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.references.airlines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.airlines>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.references.airlines>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.references.airlines>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.references.airlines>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReferencesAirlinesAirlineCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.references.airlines>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReferencesAirlinesAirlineCodeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.references
          .airlines(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReferencesAirportsAirportCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.references.airports>[0]>,
  options: Parameters<ReturnType<typeof client.references.airports>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['references', '/references/airports/{airportCode}', toValue(params), keyArgs] as const
}

export function getReferencesAirportsAirportCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.references.airports>[0]>,
  options: Parameters<ReturnType<typeof client.references.airports>['get']>[0],
) {
  return {
    queryKey: computed(() => getReferencesAirportsAirportCodeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.references
        .airports(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReferencesAirportsAirportCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.references.airports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.airports>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.references.airports>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.references.airports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.references.airports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReferencesAirportsAirportCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.references.airports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReferencesAirportsAirportCodeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.references
          .airports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReferencesCitiesCityCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.references.cities>[0]>,
  options: Parameters<ReturnType<typeof client.references.cities>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['references', '/references/cities/{cityCode}', toValue(params), keyArgs] as const
}

export function getReferencesCitiesCityCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.references.cities>[0]>,
  options: Parameters<ReturnType<typeof client.references.cities>['get']>[0],
) {
  return {
    queryKey: computed(() => getReferencesCitiesCityCodeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.references
        .cities(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReferencesCitiesCityCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.references.cities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.cities>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.references.cities>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.references.cities>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.references.cities>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReferencesCitiesCityCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.references.cities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReferencesCitiesCityCodeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.references
          .cities(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReferencesCountriesCountryCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.references.countries>[0]>,
  options: Parameters<ReturnType<typeof client.references.countries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['references', '/references/countries/{countryCode}', toValue(params), keyArgs] as const
}

export function getReferencesCountriesCountryCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.references.countries>[0]>,
  options: Parameters<ReturnType<typeof client.references.countries>['get']>[0],
) {
  return {
    queryKey: computed(() => getReferencesCountriesCountryCodeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.references
        .countries(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReferencesCountriesCountryCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.references.countries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.countries>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.references.countries>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.references.countries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.references.countries>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReferencesCountriesCountryCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.references.countries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReferencesCountriesCountryCodeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.references
          .countries(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
