import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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
  params: Parameters<typeof client.offers.lounges>[0],
  options: Parameters<ReturnType<typeof client.offers.lounges>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offers', '/offers/lounges/{location}', params, keyArgs] as const
}

export function getOffersLoungesLocationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offers.lounges>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offers.lounges>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offers.lounges>[0],
  options: Parameters<ReturnType<typeof client.offers.lounges>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.offers.lounges>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOffersLoungesLocationQueryKey>
  >({
    queryKey: getOffersLoungesLocationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.offers
        .lounges(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOffersLoungesLocation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offers.lounges>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offers.lounges>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.offers.lounges>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offers.lounges>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOffersLoungesLocationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.offers.lounges>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOffersLoungesLocationQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOffersSeatmapsFlightNumberOriginDestinationDateCabinClassQueryKey(
  params: Parameters<typeof client.offers.seatmaps>[0],
  params2: Parameters<ReturnType<typeof client.offers.seatmaps>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.offers.seatmaps>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.offers.seatmaps>>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.offers.seatmaps>>>>
  >[0],
) {
  return [
    'offers',
    '/offers/seatmaps/{flightNumber}/{origin}/{destination}/{date}/{cabinClass}',
    params,
    params2,
    params3,
    params4,
    params5,
  ] as const
}

export function getOffersSeatmapsFlightNumberOriginDestinationDateCabinClassQueryOptions<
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
  params: Parameters<typeof client.offers.seatmaps>[0],
  params2: Parameters<ReturnType<typeof client.offers.seatmaps>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.offers.seatmaps>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.offers.seatmaps>>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.offers.seatmaps>>>>
  >[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.offers.seatmaps>>>>>['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getOffersSeatmapsFlightNumberOriginDestinationDateCabinClassQueryKey>
  >({
    queryKey: getOffersSeatmapsFlightNumberOriginDestinationDateCabinClassQueryKey(
      params,
      params2,
      params3,
      params4,
      params5,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.offers
        .seatmaps(params)(params2)(params3)(params4)(params5)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOffersSeatmapsFlightNumberOriginDestinationDateCabinClass<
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
  params: () => Parameters<typeof client.offers.seatmaps>[0],
  params2: () => Parameters<ReturnType<typeof client.offers.seatmaps>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.offers.seatmaps>>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client.offers.seatmaps>>>>[0],
  params5: () => Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.offers.seatmaps>>>>
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getOffersSeatmapsFlightNumberOriginDestinationDateCabinClassQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.offers.seatmaps>>>>
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOffersSeatmapsFlightNumberOriginDestinationDateCabinClassQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        params5(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOperationsFlightstatusArrivalsAirportCodeFromDateTimeQueryKey(
  params: Parameters<typeof client.operations.flightstatus.arrivals>[0],
  params2: Parameters<ReturnType<typeof client.operations.flightstatus.arrivals>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.operations.flightstatus.arrivals>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'operations',
    '/operations/flightstatus/arrivals/{airportCode}/{fromDateTime}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOperationsFlightstatusArrivalsAirportCodeFromDateTimeQueryOptions<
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
  params: Parameters<typeof client.operations.flightstatus.arrivals>[0],
  params2: Parameters<ReturnType<typeof client.operations.flightstatus.arrivals>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.operations.flightstatus.arrivals>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.arrivals>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOperationsFlightstatusArrivalsAirportCodeFromDateTimeQueryKey>
  >({
    queryKey: getOperationsFlightstatusArrivalsAirportCodeFromDateTimeQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.operations.flightstatus
        .arrivals(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOperationsFlightstatusArrivalsAirportCodeFromDateTime<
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
  params: () => Parameters<typeof client.operations.flightstatus.arrivals>[0],
  params2: () => Parameters<ReturnType<typeof client.operations.flightstatus.arrivals>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getOperationsFlightstatusArrivalsAirportCodeFromDateTimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.operations.flightstatus.arrivals>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOperationsFlightstatusArrivalsAirportCodeFromDateTimeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOperationsFlightstatusDeparturesAirportCodeFromDateTimeQueryKey(
  params: Parameters<typeof client.operations.flightstatus.departures>[0],
  params2: Parameters<ReturnType<typeof client.operations.flightstatus.departures>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.operations.flightstatus.departures>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'operations',
    '/operations/flightstatus/departures/{airportCode}/{fromDateTime}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOperationsFlightstatusDeparturesAirportCodeFromDateTimeQueryOptions<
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
  params: Parameters<typeof client.operations.flightstatus.departures>[0],
  params2: Parameters<ReturnType<typeof client.operations.flightstatus.departures>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.operations.flightstatus.departures>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.departures>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOperationsFlightstatusDeparturesAirportCodeFromDateTimeQueryKey>
  >({
    queryKey: getOperationsFlightstatusDeparturesAirportCodeFromDateTimeQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.operations.flightstatus
        .departures(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOperationsFlightstatusDeparturesAirportCodeFromDateTime<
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
  params: () => Parameters<typeof client.operations.flightstatus.departures>[0],
  params2: () => Parameters<ReturnType<typeof client.operations.flightstatus.departures>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getOperationsFlightstatusDeparturesAirportCodeFromDateTimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.operations.flightstatus.departures>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOperationsFlightstatusDeparturesAirportCodeFromDateTimeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOperationsFlightstatusRouteOriginDestinationDateQueryKey(
  params: Parameters<typeof client.operations.flightstatus.route>[0],
  params2: Parameters<ReturnType<typeof client.operations.flightstatus.route>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.operations.flightstatus.route>>>[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.route>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'operations',
    '/operations/flightstatus/route/{origin}/{destination}/{date}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getOperationsFlightstatusRouteOriginDestinationDateQueryOptions<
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
  params: Parameters<typeof client.operations.flightstatus.route>[0],
  params2: Parameters<ReturnType<typeof client.operations.flightstatus.route>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.operations.flightstatus.route>>>[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.route>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.route>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOperationsFlightstatusRouteOriginDestinationDateQueryKey>
  >({
    queryKey: getOperationsFlightstatusRouteOriginDestinationDateQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.operations.flightstatus
        .route(params)(params2)(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOperationsFlightstatusRouteOriginDestinationDate<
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
  params: () => Parameters<typeof client.operations.flightstatus.route>[0],
  params2: () => Parameters<ReturnType<typeof client.operations.flightstatus.route>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.operations.flightstatus.route>>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getOperationsFlightstatusRouteOriginDestinationDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.route>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOperationsFlightstatusRouteOriginDestinationDateQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOperationsFlightstatusFlightNumberDateQueryKey(
  params: Parameters<typeof client.operations.flightstatus>[0],
  params2: Parameters<ReturnType<typeof client.operations.flightstatus>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.operations.flightstatus>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'operations',
    '/operations/flightstatus/{flightNumber}/{date}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getOperationsFlightstatusFlightNumberDateQueryOptions<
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
  params: Parameters<typeof client.operations.flightstatus>[0],
  params2: Parameters<ReturnType<typeof client.operations.flightstatus>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.operations.flightstatus>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOperationsFlightstatusFlightNumberDateQueryKey>
  >({
    queryKey: getOperationsFlightstatusFlightNumberDateQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.operations
        .flightstatus(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOperationsFlightstatusFlightNumberDate<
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
  params: () => Parameters<typeof client.operations.flightstatus>[0],
  params2: () => Parameters<ReturnType<typeof client.operations.flightstatus>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOperationsFlightstatusFlightNumberDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.operations.flightstatus>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOperationsFlightstatusFlightNumberDateQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOperationsSchedulesOriginDestinationFromDateTimeQueryKey(
  params: Parameters<typeof client.operations.schedules>[0],
  params2: Parameters<ReturnType<typeof client.operations.schedules>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.operations.schedules>>>[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.operations.schedules>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'operations',
    '/operations/schedules/{origin}/{destination}/{fromDateTime}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getOperationsSchedulesOriginDestinationFromDateTimeQueryOptions<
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
  params: Parameters<typeof client.operations.schedules>[0],
  params2: Parameters<ReturnType<typeof client.operations.schedules>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.operations.schedules>>>[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.operations.schedules>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.operations.schedules>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOperationsSchedulesOriginDestinationFromDateTimeQueryKey>
  >({
    queryKey: getOperationsSchedulesOriginDestinationFromDateTimeQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.operations
        .schedules(params)(params2)(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOperationsSchedulesOriginDestinationFromDateTime<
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
  params: () => Parameters<typeof client.operations.schedules>[0],
  params2: () => Parameters<ReturnType<typeof client.operations.schedules>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.operations.schedules>>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getOperationsSchedulesOriginDestinationFromDateTimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.operations.schedules>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOperationsSchedulesOriginDestinationFromDateTimeQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getReferencesAircraftAircraftCodeQueryKey(
  params: Parameters<typeof client.references.aircraft>[0],
  options: Parameters<ReturnType<typeof client.references.aircraft>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['references', '/references/aircraft/{aircraftCode}', params, keyArgs] as const
}

export function getReferencesAircraftAircraftCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.references.aircraft>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.aircraft>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.references.aircraft>[0],
  options: Parameters<ReturnType<typeof client.references.aircraft>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.references.aircraft>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReferencesAircraftAircraftCodeQueryKey>
  >({
    queryKey: getReferencesAircraftAircraftCodeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.references
        .aircraft(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createReferencesAircraftAircraftCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.references.aircraft>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.aircraft>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.references.aircraft>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.references.aircraft>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReferencesAircraftAircraftCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.references.aircraft>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getReferencesAircraftAircraftCodeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getReferencesAirlinesAirlineCodeQueryKey(
  params: Parameters<typeof client.references.airlines>[0],
  options: Parameters<ReturnType<typeof client.references.airlines>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['references', '/references/airlines/{airlineCode}', params, keyArgs] as const
}

export function getReferencesAirlinesAirlineCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.references.airlines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.airlines>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.references.airlines>[0],
  options: Parameters<ReturnType<typeof client.references.airlines>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.references.airlines>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReferencesAirlinesAirlineCodeQueryKey>
  >({
    queryKey: getReferencesAirlinesAirlineCodeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.references
        .airlines(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createReferencesAirlinesAirlineCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.references.airlines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.airlines>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.references.airlines>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.references.airlines>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReferencesAirlinesAirlineCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.references.airlines>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getReferencesAirlinesAirlineCodeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getReferencesAirportsAirportCodeQueryKey(
  params: Parameters<typeof client.references.airports>[0],
  options: Parameters<ReturnType<typeof client.references.airports>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['references', '/references/airports/{airportCode}', params, keyArgs] as const
}

export function getReferencesAirportsAirportCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.references.airports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.airports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.references.airports>[0],
  options: Parameters<ReturnType<typeof client.references.airports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.references.airports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReferencesAirportsAirportCodeQueryKey>
  >({
    queryKey: getReferencesAirportsAirportCodeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.references
        .airports(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createReferencesAirportsAirportCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.references.airports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.airports>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.references.airports>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.references.airports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReferencesAirportsAirportCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.references.airports>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getReferencesAirportsAirportCodeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getReferencesCitiesCityCodeQueryKey(
  params: Parameters<typeof client.references.cities>[0],
  options: Parameters<ReturnType<typeof client.references.cities>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['references', '/references/cities/{cityCode}', params, keyArgs] as const
}

export function getReferencesCitiesCityCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.references.cities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.cities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.references.cities>[0],
  options: Parameters<ReturnType<typeof client.references.cities>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.references.cities>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReferencesCitiesCityCodeQueryKey>
  >({
    queryKey: getReferencesCitiesCityCodeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.references
        .cities(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createReferencesCitiesCityCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.references.cities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.cities>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.references.cities>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.references.cities>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReferencesCitiesCityCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.references.cities>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getReferencesCitiesCityCodeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getReferencesCountriesCountryCodeQueryKey(
  params: Parameters<typeof client.references.countries>[0],
  options: Parameters<ReturnType<typeof client.references.countries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['references', '/references/countries/{countryCode}', params, keyArgs] as const
}

export function getReferencesCountriesCountryCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.references.countries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.countries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.references.countries>[0],
  options: Parameters<ReturnType<typeof client.references.countries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.references.countries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReferencesCountriesCountryCodeQueryKey>
  >({
    queryKey: getReferencesCountriesCountryCodeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.references
        .countries(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createReferencesCountriesCountryCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.references.countries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.countries>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.references.countries>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.references.countries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReferencesCountriesCountryCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.references.countries>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getReferencesCountriesCountryCodeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
