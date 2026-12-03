import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getBaggageKey() {
  return ['baggage'] as const
}

export function getOffersKey() {
  return ['offers'] as const
}

export function getOrdersKey() {
  return ['orders'] as const
}

export function getPreflightKey() {
  return ['preflight'] as const
}

export function getPromotionsKey() {
  return ['promotions'] as const
}

export function getReferencesKey() {
  return ['references'] as const
}

export function getBaggageBaggagetripandcontactSearchIDQueryKey(
  params: Parameters<typeof client.baggage.baggagetripandcontact>[0],
) {
  return ['baggage', '/baggage/baggagetripandcontact/{searchID}', params] as const
}

export function getBaggageBaggagetripandcontactSearchIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.baggage.baggagetripandcontact>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.baggage.baggagetripandcontact>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.baggage.baggagetripandcontact>[0],
  options: Parameters<ReturnType<typeof client.baggage.baggagetripandcontact>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.baggage.baggagetripandcontact>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBaggageBaggagetripandcontactSearchIDQueryKey>
  >({
    queryKey: getBaggageBaggagetripandcontactSearchIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.baggage
        .baggagetripandcontact(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBaggageBaggagetripandcontactSearchID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.baggage.baggagetripandcontact>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.baggage.baggagetripandcontact>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.baggage.baggagetripandcontact>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.baggage.baggagetripandcontact>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBaggageBaggagetripandcontactSearchIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.baggage.baggagetripandcontact>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getBaggageBaggagetripandcontactSearchIDQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOffersFaresAllfaresQueryKey(
  options: Parameters<typeof client.offers.fares.allfares.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offers', '/offers/fares/allfares', keyArgs] as const
}

export function getOffersFaresAllfaresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.fares.allfares.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.fares.allfares.get>>['error'], null>,
>(options: Parameters<typeof client.offers.fares.allfares.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.offers.fares.allfares.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOffersFaresAllfaresQueryKey>
  >({
    queryKey: getOffersFaresAllfaresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.offers.fares.allfares.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOffersFaresAllfares<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.fares.allfares.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.fares.allfares.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.offers.fares.allfares.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOffersFaresAllfaresQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.offers.fares.allfares.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOffersFaresAllfaresQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOffersFaresBestfaresQueryKey(
  options: Parameters<typeof client.offers.fares.bestfares.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offers', '/offers/fares/bestfares', keyArgs] as const
}

export function getOffersFaresBestfaresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.fares.bestfares.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.fares.bestfares.get>>['error'], null>,
>(options: Parameters<typeof client.offers.fares.bestfares.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.offers.fares.bestfares.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOffersFaresBestfaresQueryKey>
  >({
    queryKey: getOffersFaresBestfaresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.offers.fares.bestfares.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOffersFaresBestfares<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.fares.bestfares.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.fares.bestfares.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.offers.fares.bestfares.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOffersFaresBestfaresQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.offers.fares.bestfares.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOffersFaresBestfaresQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOffersFaresDeeplinkQueryKey(
  options: Parameters<typeof client.offers.fares.deeplink.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offers', '/offers/fares/deeplink', keyArgs] as const
}

export function getOffersFaresDeeplinkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.fares.deeplink.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.fares.deeplink.get>>['error'], null>,
>(options: Parameters<typeof client.offers.fares.deeplink.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.offers.fares.deeplink.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOffersFaresDeeplinkQueryKey>
  >({
    queryKey: getOffersFaresDeeplinkQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.offers.fares.deeplink.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOffersFaresDeeplink<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.fares.deeplink.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.fares.deeplink.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.offers.fares.deeplink.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOffersFaresDeeplinkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.offers.fares.deeplink.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOffersFaresDeeplinkQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOffersFaresDeeplinkFfpQueryKey(
  options: Parameters<typeof client.offers.fares.deeplink.ffp.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offers', '/offers/fares/deeplink/ffp', keyArgs] as const
}

export function getOffersFaresDeeplinkFfpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.fares.deeplink.ffp.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.fares.deeplink.ffp.get>>['error'], null>,
>(options: Parameters<typeof client.offers.fares.deeplink.ffp.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.offers.fares.deeplink.ffp.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOffersFaresDeeplinkFfpQueryKey>
  >({
    queryKey: getOffersFaresDeeplinkFfpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.offers.fares.deeplink.ffp.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOffersFaresDeeplinkFfp<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.fares.deeplink.ffp.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.fares.deeplink.ffp.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.offers.fares.deeplink.ffp.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOffersFaresDeeplinkFfpQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.offers.fares.deeplink.ffp.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOffersFaresDeeplinkFfpQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOffersFaresDeeplinkItcoQueryKey(
  options: Parameters<typeof client.offers.fares.deeplink.itco.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offers', '/offers/fares/deeplink/itco', keyArgs] as const
}

export function getOffersFaresDeeplinkItcoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.fares.deeplink.itco.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.offers.fares.deeplink.itco.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.offers.fares.deeplink.itco.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.offers.fares.deeplink.itco.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOffersFaresDeeplinkItcoQueryKey>
  >({
    queryKey: getOffersFaresDeeplinkItcoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.offers.fares.deeplink.itco.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOffersFaresDeeplinkItco<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.fares.deeplink.itco.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.offers.fares.deeplink.itco.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.offers.fares.deeplink.itco.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOffersFaresDeeplinkItcoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.offers.fares.deeplink.itco.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOffersFaresDeeplinkItcoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOffersFaresFaresQueryKey(
  options: Parameters<typeof client.offers.fares.fares.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offers', '/offers/fares/fares', keyArgs] as const
}

export function getOffersFaresFaresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.fares.fares.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.fares.fares.get>>['error'], null>,
>(options: Parameters<typeof client.offers.fares.fares.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.offers.fares.fares.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOffersFaresFaresQueryKey>
  >({
    queryKey: getOffersFaresFaresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.offers.fares.fares.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOffersFaresFares<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.fares.fares.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.fares.fares.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.offers.fares.fares.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOffersFaresFaresQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.offers.fares.fares.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOffersFaresFaresQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOffersFaresLowestfaresQueryKey(
  options: Parameters<typeof client.offers.fares.lowestfares.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offers', '/offers/fares/lowestfares', keyArgs] as const
}

export function getOffersFaresLowestfaresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.fares.lowestfares.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.fares.lowestfares.get>>['error'], null>,
>(options: Parameters<typeof client.offers.fares.lowestfares.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.offers.fares.lowestfares.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOffersFaresLowestfaresQueryKey>
  >({
    queryKey: getOffersFaresLowestfaresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.offers.fares.lowestfares.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOffersFaresLowestfares<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.fares.lowestfares.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.fares.lowestfares.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.offers.fares.lowestfares.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOffersFaresLowestfaresQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.offers.fares.lowestfares.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOffersFaresLowestfaresQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOffersFaresSubscriptionsQueryKey(
  options: Parameters<typeof client.offers.fares.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offers', '/offers/fares/subscriptions', keyArgs] as const
}

export function getOffersFaresSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.fares.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.offers.fares.subscriptions.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.offers.fares.subscriptions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.offers.fares.subscriptions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOffersFaresSubscriptionsQueryKey>
  >({
    queryKey: getOffersFaresSubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.offers.fares.subscriptions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOffersFaresSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.fares.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.offers.fares.subscriptions.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.offers.fares.subscriptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOffersFaresSubscriptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.offers.fares.subscriptions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOffersFaresSubscriptionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOffersOndRouteOriginDestinationQueryKey(
  params: Parameters<typeof client.offers.ond.route>[0],
  params2: Parameters<ReturnType<typeof client.offers.ond.route>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.offers.ond.route>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offers', '/offers/ond/route/{origin}/{destination}', params, params2, keyArgs] as const
}

export function getOffersOndRouteOriginDestinationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.offers.ond.route>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.offers.ond.route>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offers.ond.route>[0],
  params2: Parameters<ReturnType<typeof client.offers.ond.route>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.offers.ond.route>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.offers.ond.route>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOffersOndRouteOriginDestinationQueryKey>
  >({
    queryKey: getOffersOndRouteOriginDestinationQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.offers.ond
        .route(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOffersOndRouteOriginDestination<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.offers.ond.route>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.offers.ond.route>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.offers.ond.route>[0],
  params2: () => Parameters<ReturnType<typeof client.offers.ond.route>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.offers.ond.route>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOffersOndRouteOriginDestinationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.offers.ond.route>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOffersOndRouteOriginDestinationQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOffersOndStatusQueryKey(
  options: Parameters<typeof client.offers.ond.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offers', '/offers/ond/status', keyArgs] as const
}

export function getOffersOndStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.ond.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.ond.status.get>>['error'], null>,
>(options: Parameters<typeof client.offers.ond.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.offers.ond.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOffersOndStatusQueryKey>
  >({
    queryKey: getOffersOndStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.offers.ond.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOffersOndStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.offers.ond.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.ond.status.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.offers.ond.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOffersOndStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.offers.ond.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOffersOndStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOffersOndTopQueryKey(options: Parameters<typeof client.offers.ond.top.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offers', '/offers/ond/top', keyArgs] as const
}

export function getOffersOndTopQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.offers.ond.top.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.ond.top.get>>['error'], null>,
>(options: Parameters<typeof client.offers.ond.top.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.offers.ond.top.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOffersOndTopQueryKey>
  >({
    queryKey: getOffersOndTopQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.offers.ond.top.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOffersOndTop<
  TData = Extract<Awaited<ReturnType<typeof client.offers.ond.top.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offers.ond.top.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.offers.ond.top.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOffersOndTopQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.offers.ond.top.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOffersOndTopQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOrdersOrdersOrderIDNameQueryKey(
  params: Parameters<typeof client.orders.orders>[0],
  params2: Parameters<ReturnType<typeof client.orders.orders>>[0],
) {
  return ['orders', '/orders/orders/{orderID}/{name}', params, params2] as const
}

export function getOrdersOrdersOrderIDNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orders.orders>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orders.orders>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders.orders>[0],
  params2: Parameters<ReturnType<typeof client.orders.orders>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.orders.orders>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.orders.orders>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrdersOrdersOrderIDNameQueryKey>
  >({
    queryKey: getOrdersOrdersOrderIDNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.orders
        .orders(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOrdersOrdersOrderIDName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orders.orders>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orders.orders>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.orders.orders>[0],
  params2: () => Parameters<ReturnType<typeof client.orders.orders>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.orders.orders>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrdersOrdersOrderIDNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.orders.orders>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOrdersOrdersOrderIDNameQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutPreflightAutocheckinTicketnumberMutationKey() {
  return ['preflight', '/preflight/autocheckin/{ticketnumber}', 'PUT'] as const
}

export function getPutPreflightAutocheckinTicketnumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preflight.autocheckin>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.preflight.autocheckin>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.preflight.autocheckin>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.preflight.autocheckin>['put']>[0]
      options: Parameters<ReturnType<typeof client.preflight.autocheckin>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPreflightAutocheckinTicketnumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.preflight.autocheckin(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPreflightAutocheckinTicketnumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.preflight.autocheckin>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.preflight.autocheckin>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.preflight.autocheckin>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.preflight.autocheckin>['put']>[0]
            options: Parameters<ReturnType<typeof client.preflight.autocheckin>['put']>[1]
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
    const mutationDefaults = getPutPreflightAutocheckinTicketnumberMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPromotionsPriceoffersFlightsOndOriginDestinationQueryKey(
  params: Parameters<typeof client.promotions.priceoffers.flights.ond>[0],
  params2: Parameters<ReturnType<typeof client.promotions.priceoffers.flights.ond>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.promotions.priceoffers.flights.ond>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'promotions',
    '/promotions/priceoffers/flights/ond/{origin}/{destination}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getPromotionsPriceoffersFlightsOndOriginDestinationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.promotions.priceoffers.flights.ond>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.promotions.priceoffers.flights.ond>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.promotions.priceoffers.flights.ond>[0],
  params2: Parameters<ReturnType<typeof client.promotions.priceoffers.flights.ond>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.promotions.priceoffers.flights.ond>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.promotions.priceoffers.flights.ond>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPromotionsPriceoffersFlightsOndOriginDestinationQueryKey>
  >({
    queryKey: getPromotionsPriceoffersFlightsOndOriginDestinationQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.promotions.priceoffers.flights
        .ond(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPromotionsPriceoffersFlightsOndOriginDestination<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.promotions.priceoffers.flights.ond>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.promotions.priceoffers.flights.ond>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.promotions.priceoffers.flights.ond>[0],
  params2: () => Parameters<ReturnType<typeof client.promotions.priceoffers.flights.ond>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.promotions.priceoffers.flights.ond>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPromotionsPriceoffersFlightsOndOriginDestinationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.promotions.priceoffers.flights.ond>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPromotionsPriceoffersFlightsOndOriginDestinationQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getReferencesSeatdetailsAircraftCodeCabinCodeQueryKey(
  params: Parameters<typeof client.references.seatdetails>[0],
  params2: Parameters<ReturnType<typeof client.references.seatdetails>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.references.seatdetails>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'references',
    '/references/seatdetails/{aircraftCode}/{cabinCode}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getReferencesSeatdetailsAircraftCodeCabinCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.references.seatdetails>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.references.seatdetails>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.references.seatdetails>[0],
  params2: Parameters<ReturnType<typeof client.references.seatdetails>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.references.seatdetails>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.references.seatdetails>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReferencesSeatdetailsAircraftCodeCabinCodeQueryKey>
  >({
    queryKey: getReferencesSeatdetailsAircraftCodeCabinCodeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.references
        .seatdetails(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createReferencesSeatdetailsAircraftCodeCabinCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.references.seatdetails>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.references.seatdetails>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.references.seatdetails>[0],
  params2: () => Parameters<ReturnType<typeof client.references.seatdetails>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.references.seatdetails>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReferencesSeatdetailsAircraftCodeCabinCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.references.seatdetails>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getReferencesSeatdetailsAircraftCodeCabinCodeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
