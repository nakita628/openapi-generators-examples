import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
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

export function getGetOffersLoungesLocationKey(
  params: Parameters<typeof client.offers.lounges>[0],
  options: Parameters<ReturnType<typeof client.offers.lounges>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offers', '/offers/lounges/{location}', params, keyArgs] as const
}

export function useGetOffersLoungesLocation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offers.lounges>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offers.lounges>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offers.lounges>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.offers.lounges>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOffersLoungesLocationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offers.lounges>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offers.lounges(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOffersLoungesLocation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offers.lounges>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offers.lounges>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offers.lounges>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.offers.lounges>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOffersLoungesLocationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offers.lounges>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offers.lounges(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOffersSeatmapsFlightNumberOriginDestinationDateCabinClassKey(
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

export function useGetOffersSeatmapsFlightNumberOriginDestinationDateCabinClass<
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
  options: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.offers.seatmaps>>>>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOffersSeatmapsFlightNumberOriginDestinationDateCabinClassKey(
            params,
            params2,
            params3,
            params4,
            params5,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offers
          .seatmaps(params)(params2)(params3)(params4)(params5)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOffersSeatmapsFlightNumberOriginDestinationDateCabinClass<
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
  options: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.offers.seatmaps>>>>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOffersSeatmapsFlightNumberOriginDestinationDateCabinClassKey(
            params,
            params2,
            params3,
            params4,
            params5,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offers
          .seatmaps(params)(params2)(params3)(params4)(params5)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOperationsFlightstatusArrivalsAirportCodeFromDateTimeKey(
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

export function useGetOperationsFlightstatusArrivalsAirportCodeFromDateTime<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.arrivals>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.operations.flightstatus.arrivals>[0],
  params2: Parameters<ReturnType<typeof client.operations.flightstatus.arrivals>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.arrivals>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.operations.flightstatus.arrivals>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOperationsFlightstatusArrivalsAirportCodeFromDateTimeKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.arrivals>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.operations.flightstatus
          .arrivals(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOperationsFlightstatusArrivalsAirportCodeFromDateTime<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.arrivals>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.operations.flightstatus.arrivals>[0],
  params2: Parameters<ReturnType<typeof client.operations.flightstatus.arrivals>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.arrivals>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.operations.flightstatus.arrivals>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOperationsFlightstatusArrivalsAirportCodeFromDateTimeKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.arrivals>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.operations.flightstatus
          .arrivals(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOperationsFlightstatusDeparturesAirportCodeFromDateTimeKey(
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

export function useGetOperationsFlightstatusDeparturesAirportCodeFromDateTime<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.departures>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.operations.flightstatus.departures>[0],
  params2: Parameters<ReturnType<typeof client.operations.flightstatus.departures>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.operations.flightstatus.departures>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.operations.flightstatus.departures>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOperationsFlightstatusDeparturesAirportCodeFromDateTimeKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.operations.flightstatus.departures>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.operations.flightstatus
          .departures(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOperationsFlightstatusDeparturesAirportCodeFromDateTime<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.departures>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.operations.flightstatus.departures>[0],
  params2: Parameters<ReturnType<typeof client.operations.flightstatus.departures>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.operations.flightstatus.departures>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.operations.flightstatus.departures>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOperationsFlightstatusDeparturesAirportCodeFromDateTimeKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.operations.flightstatus.departures>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.operations.flightstatus
          .departures(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOperationsFlightstatusRouteOriginDestinationDateKey(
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

export function useGetOperationsFlightstatusRouteOriginDestinationDate<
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
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.route>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.route>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOperationsFlightstatusRouteOriginDestinationDateKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.route>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.operations.flightstatus
          .route(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOperationsFlightstatusRouteOriginDestinationDate<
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
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.route>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.route>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOperationsFlightstatusRouteOriginDestinationDateKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus.route>>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.operations.flightstatus
          .route(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOperationsFlightstatusFlightNumberDateKey(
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

export function useGetOperationsFlightstatusFlightNumberDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.operations.flightstatus>[0],
  params2: Parameters<ReturnType<typeof client.operations.flightstatus>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.operations.flightstatus>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOperationsFlightstatusFlightNumberDateKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.operations
          .flightstatus(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOperationsFlightstatusFlightNumberDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.operations.flightstatus>[0],
  params2: Parameters<ReturnType<typeof client.operations.flightstatus>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.operations.flightstatus>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOperationsFlightstatusFlightNumberDateKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.operations.flightstatus>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.operations
          .flightstatus(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOperationsSchedulesOriginDestinationFromDateTimeKey(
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

export function useGetOperationsSchedulesOriginDestinationFromDateTime<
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
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.operations.schedules>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.operations.schedules>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOperationsSchedulesOriginDestinationFromDateTimeKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.operations.schedules>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.operations
          .schedules(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOperationsSchedulesOriginDestinationFromDateTime<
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
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.operations.schedules>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.operations.schedules>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOperationsSchedulesOriginDestinationFromDateTimeKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.operations.schedules>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.operations
          .schedules(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReferencesAircraftAircraftCodeKey(
  params: Parameters<typeof client.references.aircraft>[0],
  options: Parameters<ReturnType<typeof client.references.aircraft>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['references', '/references/aircraft/{aircraftCode}', params, keyArgs] as const
}

export function useGetReferencesAircraftAircraftCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.aircraft>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.references.aircraft>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.references.aircraft>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.references.aircraft>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReferencesAircraftAircraftCodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.references.aircraft>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.references.aircraft(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReferencesAircraftAircraftCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.aircraft>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.references.aircraft>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.references.aircraft>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.references.aircraft>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReferencesAircraftAircraftCodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.references.aircraft>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.references.aircraft(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReferencesAirlinesAirlineCodeKey(
  params: Parameters<typeof client.references.airlines>[0],
  options: Parameters<ReturnType<typeof client.references.airlines>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['references', '/references/airlines/{airlineCode}', params, keyArgs] as const
}

export function useGetReferencesAirlinesAirlineCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.airlines>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.references.airlines>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.references.airlines>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.references.airlines>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReferencesAirlinesAirlineCodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.references.airlines>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.references.airlines(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReferencesAirlinesAirlineCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.airlines>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.references.airlines>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.references.airlines>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.references.airlines>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReferencesAirlinesAirlineCodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.references.airlines>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.references.airlines(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReferencesAirportsAirportCodeKey(
  params: Parameters<typeof client.references.airports>[0],
  options: Parameters<ReturnType<typeof client.references.airports>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['references', '/references/airports/{airportCode}', params, keyArgs] as const
}

export function useGetReferencesAirportsAirportCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.airports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.references.airports>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.references.airports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.references.airports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReferencesAirportsAirportCodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.references.airports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.references.airports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReferencesAirportsAirportCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.airports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.references.airports>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.references.airports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.references.airports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReferencesAirportsAirportCodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.references.airports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.references.airports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReferencesCitiesCityCodeKey(
  params: Parameters<typeof client.references.cities>[0],
  options: Parameters<ReturnType<typeof client.references.cities>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['references', '/references/cities/{cityCode}', params, keyArgs] as const
}

export function useGetReferencesCitiesCityCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.cities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.references.cities>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.references.cities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.references.cities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReferencesCitiesCityCodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.references.cities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.references.cities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReferencesCitiesCityCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.cities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.references.cities>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.references.cities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.references.cities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReferencesCitiesCityCodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.references.cities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.references.cities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReferencesCountriesCountryCodeKey(
  params: Parameters<typeof client.references.countries>[0],
  options: Parameters<ReturnType<typeof client.references.countries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['references', '/references/countries/{countryCode}', params, keyArgs] as const
}

export function useGetReferencesCountriesCountryCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.countries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.references.countries>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.references.countries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.references.countries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReferencesCountriesCountryCodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.references.countries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.references.countries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReferencesCountriesCountryCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.references.countries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.references.countries>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.references.countries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.references.countries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReferencesCountriesCountryCodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.references.countries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.references.countries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
